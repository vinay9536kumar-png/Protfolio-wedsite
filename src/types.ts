export interface Project {
  id: string;
  code: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  metaKey: string;
  metaValue: string;
  actionText: string;
  colorType?: 'primary' | 'secondary' | 'fixed';
  spanCols?: number;
  isNew?: boolean;
  githubUrl?: string;
  liveUrl?: string;
  playground: {
    type: 'chatbot' | 'supportbot' | 'voice' | 'resume' | 'content' | 'rag-pdf' | 'multi-agent' | 'feedback';
    headline: string;
    description: string;
    initialData?: unknown;
  };
}

export interface Certificate {
  id: string;
  issuer: string;
  date: string;
  title: string;
  description: string;
  metaKey: string;
  metaValue: string;
  badgeText: string;
  badgeType: 'secondary' | 'primary';
  imageUrl: string;
  fullDetails: {
    recipient: string;
    tenure?: string;
    verifiedId?: string;
    signers?: string;
    skillsVerified: string[];
  };
}

export interface EducationItem {
  id: string;
  badge: string;
  badgeColor: string;
  period: string;
  title: string;
  institution: string;
  note: string;
}

export interface Endorsement {
  id: string;
  name: string;
  role: string;
  quote: string;
  affiliation: string;
  status: 'CONFIRMED' | 'VERIFIED';
  icon: string;
  accentColor: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  type?: 'success' | 'info';
}
