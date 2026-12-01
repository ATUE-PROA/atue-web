interface LegalSection {
  id: string
  title: string
  paragraphs: readonly string[]
}

export const LEGAL_FOOTER = {
  description: 'Conformidade digital para pequenas e médias empresas.',
  copyright: '© 2026 ATUE. Todos os direitos reservados.',
} as const

export const LEGAL_BACK_LABEL = 'Voltar para o início'

const PRIVACY_SECTIONS: readonly LegalSection[] = [
  {
    id: 'dados',
    title: 'Dados coletados',
    paragraphs: [
      'O ATUE coleta os dados necessários para criar e manter a conta da sua empresa, como nome, e-mail, organização, CNPJ e setor.',
      'Também registramos informações de uso da plataforma para segurança, suporte, melhoria do serviço e geração dos relatórios solicitados.',
    ],
  },
  {
    id: 'uso',
    title: 'Como usamos os dados',
    paragraphs: [
      'Usamos os dados para autenticar o acesso, executar diagnósticos, gerar relatórios, prestar suporte e cumprir obrigações legais e regulatórias.',
      'Não vendemos dados pessoais nem os utilizamos para publicidade de terceiros.',
    ],
  },
  {
    id: 'compartilhamento',
    title: 'Compartilhamento',
    paragraphs: [
      'Compartilhamos dados apenas com fornecedores que apoiam a operação da plataforma, sob obrigações de confidencialidade e segurança, ou quando exigido por lei.',
    ],
  },
  {
    id: 'seguranca',
    title: 'Retenção e segurança',
    paragraphs: [
      'Mantemos os dados pelo período necessário às finalidades descritas e às obrigações legais aplicáveis.',
      'Adotamos controles técnicos e administrativos para proteger as informações contra acesso não autorizado, perda ou alteração.',
    ],
  },
  {
    id: 'direitos',
    title: 'Seus direitos',
    paragraphs: [
      'Você pode solicitar confirmação de tratamento, acesso, correção, portabilidade, anonimização ou exclusão dos seus dados, conforme a LGPD.',
      'Para exercer seus direitos, entre em contato pelo canal de atendimento da ATUE.',
    ],
  },
  {
    id: 'contato',
    title: 'Contato',
    paragraphs: [
      'Dúvidas sobre privacidade podem ser enviadas pelo formulário de contato ou diretamente ao encarregado de dados da ATUE.',
    ],
  },
]

const TERMS_SECTIONS: readonly LegalSection[] = [
  {
    id: 'uso',
    title: 'Uso da plataforma',
    paragraphs: [
      'O ATUE é uma plataforma de apoio à organização de conformidade em privacidade e segurança da informação.',
      'Você é responsável pelas informações fornecidas e pelo uso das credenciais da sua conta.',
    ],
  },
  {
    id: 'planos',
    title: 'Planos e pagamentos',
    paragraphs: [
      'Os planos e valores apresentados estão sujeitos às condições comerciais vigentes.',
      'A contratação, renovação e cancelamento seguem as condições do plano escolhido.',
    ],
  },
  {
    id: 'limites',
    title: 'Limites do serviço',
    paragraphs: [
      'O ATUE organiza diagnósticos, evidências e relatórios, mas não substitui avaliação jurídica nem garante conformidade automática com a LGPD.',
      'As decisões sobre o que implementar permanecem com a sua empresa.',
    ],
  },
  {
    id: 'uso-adequado',
    title: 'Uso adequado',
    paragraphs: [
      'Não utilize a plataforma para inserir dados sensíveis de terceiros sem autorização ou para atividades ilícitas.',
      'Podemos suspender contas que violem estes termos ou coloquem a segurança da plataforma em risco.',
    ],
  },
  {
    id: 'contato',
    title: 'Contato',
    paragraphs: ['Dúvidas sobre estes termos podem ser enviadas pelo formulário de contato.'],
  },
]

export const PRIVACY_CONTENT = {
  eyebrow: 'Privacidade',
  title: 'Política de Privacidade',
  intro: 'Esta política descreve como o ATUE trata os dados pessoais utilizados na plataforma.',
  disclaimer: 'Última atualização: novembro de 2026.',
  sections: PRIVACY_SECTIONS,
} as const

export const TERMS_CONTENT = {
  eyebrow: 'Termos',
  title: 'Termos de Uso',
  intro: 'Estas condições regem o uso da plataforma ATUE.',
  disclaimer: 'Última atualização: novembro de 2026.',
  sections: TERMS_SECTIONS,
} as const

export const CONTACT_CONTENT = {
  eyebrow: 'Contato',
  title: 'Fale com o ATUE',
  intro: 'Envie uma mensagem para o nosso time. Retornamos em até 1 dia útil.',
  formTitle: 'Envie uma mensagem',
  formDescription: 'Campos com * são obrigatórios.',
  fields: {
    nome: {
      label: 'Seu nome',
      placeholder: 'Nome e sobrenome',
      autoComplete: 'name',
    },
    email: {
      label: 'E-mail',
      placeholder: 'voce@empresa.com.br',
      autoComplete: 'email',
    },
    mensagem: {
      label: 'Mensagem',
      placeholder: 'Conte o que você precisa saber sobre o ATUE.',
    },
  },
  submitLabel: 'Enviar mensagem',
  success: {
    title: 'Mensagem enviada',
    description: 'Recebemos sua mensagem. Nosso time retornará em até 1 dia útil.',
  },
  supportNote: 'Conheça os planos do ATUE e escolha o mais adequado para a sua operação.',
  plansLinkLabel: 'Ver planos',
} as const
