export const CADASTRO_CONTENT = {
  eyebrow: 'Conformidade digital',
  title: 'Crie a conta da sua empresa',
  description:
    'Organize documentos, acompanhe pendências e demonstre conformidade para clientes e auditorias.',
  domainLabel: 'Domínio da empresa',
  domainNote:
    'O domínio será usado no diagnóstico da empresa. Você pode atualizar depois nas configurações.',
  nextSteps: {
    title: 'O que acontece depois',
    items: [
      'Você cria a conta da empresa.',
      'Escolhe o plano mais adequado.',
      'Gera o primeiro diagnóstico no painel.',
    ],
  },
  formTitle: 'Dados da conta',
  formDescription: 'Preencha os dados abaixo para criar a conta da sua empresa.',
  fields: {
    nome: {
      label: 'Seu nome',
      placeholder: 'Nome e sobrenome',
      autoComplete: 'name',
    },
    email: {
      label: 'E-mail corporativo',
      placeholder: 'voce@empresa.com.br',
      autoComplete: 'email',
    },
    empresa: {
      label: 'Nome da empresa',
      placeholder: 'Minha Empresa Ltda.',
      autoComplete: 'organization',
    },
    cnpj: {
      label: 'CNPJ',
      placeholder: '00.000.000/0000-00',
      autoComplete: 'off',
    },
    setor: {
      label: 'Setor',
      placeholder: 'Tecnologia',
      autoComplete: 'organization-title',
    },
    senha: {
      label: 'Senha',
      placeholder: 'Crie uma senha forte',
      autoComplete: 'new-password',
    },
  },
  passwordChecklistLabel: 'Sua senha precisa ter:',
  passwordRules: {
    length: 'Pelo menos 8 caracteres',
    letter: 'Pelo menos uma letra',
    number: 'Pelo menos um número',
  },
  consent: {
    label: 'Li e concordo com os Termos de uso e a Política de privacidade.',
    termsLink: 'Ler os termos',
    privacyLink: 'Ler a privacidade',
  },
  submitLabel: 'Criar conta',
  submittingLabel: 'Criando conta...',
  brandPhoto: {
    src: '/photos/documentos-analise.jpg',
    alt: 'Mãos analisando documentos e anotações ao lado de notebooks',
    width: 1300,
    height: 868,
  },
  successTitle: 'Conta criada com sucesso',
  successDescription: 'Você será encaminhado para a escolha do plano.',
  errorTitle: 'Não foi possível concluir o cadastro',
  errorDescription: 'Tente novamente. Seus dados foram preservados.',
  signInQuestion: 'Já tem uma conta?',
  signInLabel: 'Entrar',
  plansLabel: 'Comparar planos',
} as const
