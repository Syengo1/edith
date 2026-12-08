// src/lib/repositories/index.ts
import type { FoundationRepository } from "@/types/domain";
import { staticFoundationRepository } from "./static-repository";

/**
 * Single data-access entrypoint for the application.
 * Phase 2: replace `staticFoundationRepository` with a Supabase/Postgres
 * implementation without changing page or section components.
 */
export const foundationRepository: FoundationRepository =
  staticFoundationRepository;

export type { FoundationRepository };