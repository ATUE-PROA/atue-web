import type { ReportFrequency, ReportLanguage } from '@/types/settings.types'

export const SETTINGS_CONTENT = {
  eyebrow: 'Preferências da conta',
  title: 'Configurações',
  description:
    'Revise as preferências da conta, o domínio monitorado e as integrações disponíveis.',
  loading: 'Carregando configurações...',
  loadErrorTitle: 'Não foi possível carregar as configurações',
  loadErrorDescription: 'Tente novamente. Nenhuma alteração foi feita nesta tela.',
  retryLabel: 'Tentar novamente',
  notifications: {
    title: 'Notificações',
    description: 'Escolha como deseja ser notificado sobre pendências e atualizações.',
    items: {
      emailAlerts: 'Alertas por e-mail',
      weeklySummary: 'Resumo semanal de conformidade',
      criticalAlerts: 'Alertas de pendências críticas',
    },
  },
  security: {
    title: 'Segurança',
    description: 'Gerencie sua senha e acompanhe as camadas de proteção da conta.',
    fields: {
      currentPassword: {
        label: 'Senha atual',
        placeholder: 'Informe sua senha atual',
        autoComplete: 'current-password',
      },
      newPassword: {
        label: 'Nova senha',
        placeholder: 'Crie uma nova senha',
        autoComplete: 'new-password',
        helpText: 'Mínimo de 8 caracteres, com pelo menos uma letra e um número.',
      },
    },
    submitLabel: 'Alterar senha',
    submittingLabel: 'Alterando...',
    successTitle: 'Senha alterada',
    successDescription: 'Sua senha foi atualizada com sucesso.',
    errorTitle: 'Não foi possível alterar a senha',
    errorDescription: 'Tente novamente. Os campos permanecem preenchidos.',
    twoFactorTitle: 'Autenticação em dois fatores',
    twoFactorDescription: 'Camada extra de proteção para o acesso à conta.',
    twoFactorStatus: 'Em breve',
  },
  danger: {
    title: 'Zona de risco',
    description: 'Ações irreversíveis. Revise com atenção antes de prosseguir.',
    deleteLabel: 'Excluir conta permanentemente',
    dialogTitle: 'Solicitar exclusão da conta?',
    dialogDescription:
      'A exclusão da conta é permanente. Nossa equipe poderá solicitar confirmações adicionais antes de concluir o processo.',
    cancelLabel: 'Cancelar',
    confirmLabel: 'Solicitar exclusão',
    confirmingLabel: 'Solicitando...',
    successTitle: 'Solicitação registrada',
    successDescription:
      'A solicitação foi registrada. Nossa equipe entrará em contato para concluir o processo.',
    errorTitle: 'Não foi possível registrar a solicitação',
    errorDescription: 'Tente novamente. Nenhuma conta foi excluída.',
  },
  domain: {
    title: 'Domínio monitorado',
    description:
      'Domínio vinculado à sua conta para análise de conformidade. Para alterar, entre em contato com o suporte.',
    fieldLabel: 'Domínio',
    readOnlyHelp: 'O domínio não pode ser editado nesta tela.',
    verifiedLabel: 'Verificado',
    unverifiedLabel: 'Não verificado',
    lastCheckedPrefix: 'Última verificação:',
    lastCheckedUnavailable: 'data indisponível',
  },
  reports: {
    title: 'Preferências de relatório',
    description: 'Defina o idioma e a periodicidade dos relatórios gerados automaticamente.',
    languageLabel: 'Idioma dos relatórios',
    frequencyLabel: 'Periodicidade',
  },
  integrations: {
    title: 'Integrações',
    description: 'Conecte ferramentas externas para enriquecer seu painel de conformidade.',
    connectLabel: 'Conectar',
    connectingLabel: 'Conectando...',
    connectedLabel: 'Conectado',
    unavailableLabel: 'Disponível',
    moreLabel: 'Mais integrações estarão disponíveis em breve.',
    successTitle: 'Integração conectada',
    successDescription: 'A integração foi conectada à sua conta.',
    errorTitle: 'Não foi possível conectar a integração',
    errorDescription: 'Tente novamente. Nenhuma conexão foi criada.',
    items: {
      'google-search-console': {
        name: 'Google Search Console',
        description: 'Acompanhe indexação e problemas de pesquisa do domínio monitorado.',
      },
      slack: {
        name: 'Slack',
        description: 'Receba alertas de pendências no workspace da sua equipe.',
      },
    },
  },
  actions: {
    saveLabel: 'Salvar configurações',
    savingLabel: 'Salvando configurações...',
    successTitle: 'Configurações salvas',
    successDescription: 'As alterações foram aplicadas à sua conta.',
    errorTitle: 'Não foi possível salvar as configurações',
    errorDescription: 'Tente novamente. Os valores escolhidos permanecem na tela.',
  },
  footer: '© 2026 ATUE. Todos os direitos reservados.',
} as const

export const REPORT_LANGUAGE_OPTIONS = [
  { value: 'pt-BR', label: 'Português (Brasil)' },
  { value: 'en', label: 'Inglês' },
  { value: 'es', label: 'Espanhol' },
] as const satisfies readonly { value: ReportLanguage; label: string }[]

export const REPORT_FREQUENCY_OPTIONS = [
  { value: 'weekly', label: 'Semanal' },
  { value: 'monthly', label: 'Mensal' },
  { value: 'quarterly', label: 'Trimestral' },
] as const satisfies readonly { value: ReportFrequency; label: string }[]
