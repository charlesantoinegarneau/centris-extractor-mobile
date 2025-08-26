// Centris PDF Parser
// Based on the extraction logic from logique extraction.txt

export interface CentrisData {
  noCentris: string;
  adresseComplete: string;
  quartier: string;
  typePropertyete: string;
  prix: string;
  proprietaires: string;
  representants: string;
  courtiers: {
    noms: string;
    telephones: string;
    emails: string;
  };
}

export class CentrisParser {
  // Regex patterns based on the reference implementation
  private static readonly RE_CENTRIS_FOOTER = /No\s+Centris\s+(\d{5,8})\s*-\s*Page/gi;
  private static readonly RE_CENTRIS_ANY = /No\s*Centris\s*[: ]\s*(\d{5,8})/gi;
  private static readonly RE_SOMMAIRE = /Sommaire\s+financier\s+([^\n]+)/gi;
  private static readonly RE_GENRE = /Genre\s+de\s+propriété\s+([^\n]+)/gi;
  private static readonly RE_PRIX_ACTUEL = /(?:Dernier\s+prix|Prix\s+actuel)\s+([^\n]+)/gi;
  private static readonly RE_PRIX_ORIGINAL = /Prix\s+original\s+([^\n]+)/gi;
  private static readonly RE_PRIX_COMBINE = /(\d[\d\s,]*\s*\$)\s*\/\s*(\d[\d\s,]*\s*\$)/gi;
  private static readonly RE_POSTAL_CA = /\b[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTVXY]\s?\d[ABCEGHJ-NPRSTVXY]\d\b/g;
  private static readonly RE_PHONE = /(?:\+?1[\s\.-]?)?(?:\(?\d{3}\)?[\s\.-]?\d{3}[\s\.-]?\d{4})/g;
  private static readonly RE_EMAIL = /[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}/gi;
  private static readonly RE_OWNER_BLOCK_START = /Propri[ée]taire(?:\(s\))?\s+Repr[ée]sentant(?:\(s\))?/gi;
  private static readonly RE_BROKER_BLOCK_START = /Courtier\(s\)\s+inscripteur\(s\)/gi;

  private static normalizeSpace(text: string): string {
    return text.replace(/\s+/g, ' ').trim();
  }

  private static extractCentrisNumber(fullText: string): string {
    // Try footer pattern first
    let match = this.RE_CENTRIS_FOOTER.exec(fullText);
    if (match) {
      return match[1];
    }

    // Fallback to any Centris pattern
    this.RE_CENTRIS_ANY.lastIndex = 0;
    match = this.RE_CENTRIS_ANY.exec(fullText);
    return match ? match[1] : '';
  }

  private static extractAddress(fullText: string): { adresse: string; quartier: string } {
    // Look for address after "Sommaire financier"
    this.RE_SOMMAIRE.lastIndex = 0;
    const match = this.RE_SOMMAIRE.exec(fullText);
    
    if (match) {
      const line = this.normalizeSpace(match[1]);
      const quartierMatch = line.match(/\(([^)]+)\)/);
      const quartier = quartierMatch ? this.normalizeSpace(quartierMatch[1]) : '';
      
      return {
        adresse: line,
        quartier
      };
    }

    return { adresse: '', quartier: '' };
  }

  private static extractGenre(fullText: string): string {
    this.RE_GENRE.lastIndex = 0;
    const match = this.RE_GENRE.exec(fullText);
    return match ? this.normalizeSpace(match[1]) : '';
  }

  private static extractPrix(fullText: string): string {
    this.RE_PRIX_ACTUEL.lastIndex = 0;
    this.RE_PRIX_ORIGINAL.lastIndex = 0;

    const prixActuelMatch = this.RE_PRIX_ACTUEL.exec(fullText);
    const prixOriginalMatch = this.RE_PRIX_ORIGINAL.exec(fullText);

    const prixActuel = prixActuelMatch ? this.normalizeSpace(prixActuelMatch[1]) : '';
    const prixOriginal = prixOriginalMatch ? this.normalizeSpace(prixOriginalMatch[1]) : '';

    if (prixActuel && prixOriginal) {
      return `${prixActuel} / ${prixOriginal}`;
    }
    return prixActuel || prixOriginal || '';
  }

  private static extractOwnersAndReps(fullText: string): { owners: string; reps: string } {
    // Find the "Propriétaire Représentant" block
    this.RE_OWNER_BLOCK_START.lastIndex = 0;
    const blockMatch = this.RE_OWNER_BLOCK_START.exec(fullText);
    
    if (!blockMatch) {
      return { owners: '', reps: '' };
    }

    // Extract text after the block start
    const blockStart = blockMatch.index + blockMatch[0].length;
    const blockText = fullText.substring(blockStart, blockStart + 2000); // Reasonable block size
    
    const owners: string[] = [];
    const reps: string[] = [];
    
    const lines = blockText.split('\n');
    let currentEntry: string[] = [];
    
    for (const line of lines) {
      const trimmedLine = line.trim();
      if (!trimmedLine) continue;
      
      // Check for postal code as anchor
      if (this.RE_POSTAL_CA.test(trimmedLine)) {
        if (currentEntry.length > 0) {
          const entryText = currentEntry.join(' ');
          if (entryText.includes('(Mandataire')) {
            reps.push(this.normalizeSpace(entryText));
          } else {
            owners.push(this.normalizeSpace(entryText));
          }
        }
        currentEntry = [trimmedLine];
      } else if (currentEntry.length > 0) {
        currentEntry.push(trimmedLine);
      }
    }
    
    // Process last entry
    if (currentEntry.length > 0) {
      const entryText = currentEntry.join(' ');
      if (entryText.includes('(Mandataire')) {
        reps.push(this.normalizeSpace(entryText));
      } else {
        owners.push(this.normalizeSpace(entryText));
      }
    }

    return {
      owners: owners.join('; '),
      reps: reps.join('; ')
    };
  }

  private static extractBrokers(fullText: string): { noms: string; telephones: string; emails: string } {
    // Find the "Courtier(s) inscripteur(s)" block
    this.RE_BROKER_BLOCK_START.lastIndex = 0;
    const blockMatch = this.RE_BROKER_BLOCK_START.exec(fullText);
    
    if (!blockMatch) {
      return { noms: '', telephones: '', emails: '' };
    }

    // Extract text after the block start
    const blockStart = blockMatch.index + blockMatch[0].length;
    const blockText = fullText.substring(blockStart, blockStart + 1500); // Reasonable block size

    // Extract phones
    const phones: string[] = [];
    let phoneMatch;
    this.RE_PHONE.lastIndex = 0;
    while ((phoneMatch = this.RE_PHONE.exec(blockText)) !== null) {
      if (!phones.includes(phoneMatch[0])) {
        phones.push(phoneMatch[0]);
      }
    }

    // Extract emails
    const emails: string[] = [];
    let emailMatch;
    this.RE_EMAIL.lastIndex = 0;
    while ((emailMatch = this.RE_EMAIL.exec(blockText)) !== null) {
      if (!emails.includes(emailMatch[0].toLowerCase())) {
        emails.push(emailMatch[0].toLowerCase());
      }
    }

    // Infer names from emails
    const names: string[] = [];
    for (const email of emails) {
      const local = email.split('@')[0];
      // Simple name inference (this could be improved)
      const inferredName = local
        .replace(/\d+/g, '') // Remove numbers
        .replace(/[._-]/g, ' ') // Replace separators with spaces
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      if (inferredName.length > 2) {
        names.push(inferredName);
      }
    }

    return {
      noms: names.join('; '),
      telephones: phones.join('; '),
      emails: emails.join('; ')
    };
  }

  static parseText(fullText: string): CentrisData {
    const noCentris = this.extractCentrisNumber(fullText);
    const { adresse, quartier } = this.extractAddress(fullText);
    const typePropertyete = this.extractGenre(fullText);
    const prix = this.extractPrix(fullText);
    const { owners, reps } = this.extractOwnersAndReps(fullText);
    const courtiers = this.extractBrokers(fullText);

    return {
      noCentris,
      adresseComplete: adresse,
      quartier,
      typePropertyete,
      prix,
      proprietaires: owners,
      representants: reps,
      courtiers
    };
  }

  static formatOutput(data: CentrisData): string {
    const lines = [
      `No Centris ${data.noCentris}`,
      `Adresse complète : ${data.adresseComplete}`,
      `Quartier : ${data.quartier}`,
      `Type de propriété : ${data.typePropertyete}`,
      `Prix actuel / original : ${data.prix}`,
      `Propriétaire(s) : ${data.proprietaires}`,
      `Représentant(s) : ${data.representants}`,
      `Courtier(s) :`,
      `Noms : ${data.courtiers.noms}`,
      `Téléphone(s) : ${data.courtiers.telephones}`,
      `Courriel(s) : ${data.courtiers.emails}`
    ];

    return lines.join('\n');
  }
}

// Mock PDF text extraction function
// In a real implementation, this would use react-native-pdf or similar
export async function extractTextFromPDF(uri: string): Promise<string> {
  // This is a simulation - in real app you would use PDF parsing libraries
  // For now, return sample text that matches the Centris format
  return `
    No Centris 12674371 (Expiré)
    2200 Av. Mercier
    Région Montréal
    Quartier 1 190 000 $
    H1L 5H1
    Montréal (Mercier/Hochelaga-Maisonneuve)
    Dubuisson
    Mercier
    Genre de propriété 6 Plex Année de construction 1965
    
    Sommaire financier
    2200 Av. Mercier Montréal (Mercier/Hochelaga-Maisonneuve) H1L 5H1
    
    Prix original 1 300 000 $
    Dernier prix 1 190 000 $
    
    Propriétaire Représentant
    André Cormier (F)
    7333 Pierre-Corneille, app. 105
    Montréal H1M 3N9
    
    Courtier(s) inscripteur(s)
    RE/MAX ALLIANCE N.R. INC. Noël Riendeau
    Agence immobilière
    514-374-4000 514-374-4000, 514-582-5820
    noelriendeau1@gmail.com noelriendeau1@gmail.com
    http://www.noelriendeau.com
  `;
}