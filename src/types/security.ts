export interface SecurityConfig {
  jwtSecret: string;
  saltRounds: number;
}

export interface AuditLog {
  method: string;
  url: string;
  ip: string;
  timestamp: Date;
}