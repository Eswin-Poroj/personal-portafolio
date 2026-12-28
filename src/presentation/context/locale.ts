import { createContext, use } from 'react';
import type { Locale } from '../../domain/portfolio';
import { messages, type Messages } from '../i18n/messages';

export const LocaleContext = createContext<Locale>('es');

export function useLocale(): Locale {
  return use(LocaleContext);
}

export function useMessages(): Messages {
  return messages[use(LocaleContext)];
}
