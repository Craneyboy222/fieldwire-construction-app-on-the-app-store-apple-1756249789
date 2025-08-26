/* Common types */

/**
 * Represents a file that can be uploaded to the system.
 */
export interface File {
  id: number;
  projectId: number;
  name: string;
  filePath: string;
  uploadedBy: number;
  uploadDate: Date;
}

/**
 * Represents a request for information (RFI).
 */
export interface RFI {
  id: number;
  projectId: number;
  question: string;
  askedBy: number;
  status: RFIStatus;
  answer?: string;
  answeredBy?: number;
  answerDate?: Date;
}

/**
 * Status of an RFI.
 */
export type RFIStatus = 'open' | 'answered' | 'closed';