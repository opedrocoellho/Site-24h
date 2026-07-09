import {
  BadgeCheck,
  Camera,
  CheckCircle2,
  Clock3,
  ExternalLink,
  HelpCircle,
  Instagram,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Wrench,
} from 'lucide-react'

export const whatsappNumber = '5511999999999'

export const whatsappMessage =
  'Olá! Vi o site e quero saber como ficaria uma página profissional para o meu negócio.'

export const brand = {
  name: 'Site em 24h',
  tagline: 'Páginas profissionais rápidas para pequenos negócios.',
}

export const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Exemplos', href: '#exemplos' },
  { label: 'Modelo', href: '#modelo' },
  { label: 'O que inclui', href: '#inclui' },
  { label: 'Dúvidas', href: '#duvidas' },
]

export const painCards = [
  'Seu negócio passa menos confiança do que poderia',
  'Clientes perguntam preço, endereço e horários toda hora',
  'Seu Instagram não organiza tudo que o cliente precisa ver',
  'Falta um link simples com serviços, fotos e contato',
]

export const solutionItems = [
  'Apresentação do negócio',
  'Lista de serviços',
  'Fotos',
  'Localização',
  'Chamada para contato',
  'Versão para celular',
  'Visual moderno',
  'Publicação rápida',
]

export const steps = [
  {
    title: 'Você chama no WhatsApp',
    text: 'Conte qual é o seu negócio e envie as informações principais.',
  },
  {
    title: 'Criamos uma prévia',
    text: 'Montamos uma página profissional para você visualizar antes de pagar.',
  },
  {
    title: 'Você aprova',
    text: 'Se gostar do resultado, fazemos os ajustes finais.',
  },
  {
    title: 'Publicamos',
    text: 'Depois da aprovação, sua página vai ao ar e você realiza o pagamento.',
  },
]

export const examples = [
  {
    niche: 'Barbearia',
    name: 'Barbearia Corte Nobre',
    description: 'Serviços, fotos do ambiente, horários e contato em uma página direta.',
    image:
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=640&q=72',
  },
  {
    niche: 'Clínica estética',
    name: 'Clínica Bella Pele',
    description: 'Tratamentos, diferenciais, localização e contato rápido para avaliação.',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=640&q=72',
  },
  {
    niche: 'Oficina mecânica',
    name: 'Auto Prime Oficina',
    description: 'Serviços, confiança, endereço e chamada simples para pedir orçamento.',
    image:
      'https://images.unsplash.com/photo-1613214149922-f1809c99b414?auto=format&fit=crop&w=640&q=72',
  },
  {
    niche: 'Restaurante local',
    name: 'Cantinho da Massa',
    description: 'Cardápio enxuto, fotos dos pratos, horários e mapa para chegar fácil.',
    image:
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=640&q=72',
  },
  {
    niche: 'Personal trainer',
    name: 'Treino com Marina',
    description: 'Planos, resultados, agenda e chamada para avaliação inicial.',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=640&q=72',
  },
  {
    niche: 'Prestador de serviço',
    name: 'Reparos São Paulo',
    description: 'Serviços, regiões atendidas, fotos e contato para orçamento.',
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=640&q=72',
  },
]

export const demoModel = {
  badge: 'Modelo demonstrativo',
  niche: 'Barbearia',
  name: 'Barbearia Corte Nobre',
  headline: 'Corte, barba e cuidado masculino no centro da cidade',
  subtitle:
    'Atendimento com hora marcada, ambiente confortável e profissionais experientes para quem quer sair bem cuidado sem perder tempo.',
  image:
    'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=76',
  primaryCta: 'Agendar horário',
  secondaryCta: 'Ver serviços',
  highlights: ['Atendimento com hora marcada', 'Ambiente climatizado', 'Aberto de terça a sábado'],
  services: [
    { name: 'Corte masculino', price: 'R$45', text: 'Corte moderno, social ou degradê com acabamento.' },
    { name: 'Barba completa', price: 'R$35', text: 'Toalha quente, alinhamento e finalização.' },
    { name: 'Corte + barba', price: 'R$75', text: 'Pacote completo para sair pronto.' },
  ],
  gallery: [
    {
      src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=560&q=72',
      alt: 'Barbeiro finalizando corte masculino',
    },
    {
      src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=560&q=72',
      alt: 'Ambiente interno de barbearia moderna',
    },
    {
      src: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=560&q=72',
      alt: 'Detalhe de corte masculino em barbearia',
    },
  ],
  about:
    'A Corte Nobre é uma barbearia de bairro com atendimento organizado, preço claro e foco em quem valoriza um serviço bem feito. A página mostra o essencial para o cliente confiar e chamar.',
  info: [
    'Rua das Palmeiras, 120 - Centro',
    'Terça a sexta, 9h às 19h. Sábado, 9h às 16h',
    'Estacionamento próximo e atendimento por agendamento',
  ],
  testimonials: [
    { name: 'Marcos A.', text: 'Atendimento pontual e corte muito bem feito. Virei cliente fixo.' },
    { name: 'Rafael M.', text: 'Achei pelo link, vi os preços e chamei para marcar. Bem simples.' },
  ],
}

export const features = [
  { label: 'Design para celular', icon: MonitorSmartphone },
  { label: 'Serviços e preços', icon: Store },
  { label: 'Fotos do negócio', icon: Camera },
  { label: 'Localização', icon: MapPin },
  { label: 'Botão de contato', icon: MessageCircle },
  { label: 'Integração com Instagram', icon: Instagram },
  { label: 'Depoimentos', icon: Star },
  { label: 'Perguntas frequentes', icon: HelpCircle },
  { label: 'Chamada para orçamento', icon: BadgeCheck },
  { label: 'Publicação rápida', icon: Clock3 },
]

export const trustCards = [
  {
    title: 'Entrega rápida',
    text: 'Ideal para quem quer sair do improviso e aparecer melhor na internet.',
    icon: Clock3,
  },
  {
    title: 'Visual profissional',
    text: 'Seu negócio com uma apresentação mais clara, organizada e confiável.',
    icon: Sparkles,
  },
  {
    title: 'Sem risco inicial',
    text: 'Você vê uma prévia antes de decidir publicar.',
    icon: ShieldCheck,
  },
  {
    title: 'Feito para celular',
    text: 'A página é pensada para funcionar bem no celular, onde seus clientes estão.',
    icon: MonitorSmartphone,
  },
]

export const faqs = [
  {
    question: 'Preciso pagar antes?',
    answer: 'Não. Você vê uma prévia do projeto antes de decidir publicar.',
  },
  {
    question: 'Em quanto tempo fica pronto?',
    answer: 'A prévia pode ficar pronta em até 24h após o envio das informações necessárias.',
  },
  {
    question: 'O site funciona no celular?',
    answer: 'Sim. A página é responsiva e adaptada para celular, tablet e computador.',
  },
  {
    question: 'Preciso ter domínio?',
    answer:
      'Não obrigatoriamente. Podemos publicar em um link inicial e, se desejar, configurar um domínio próprio depois.',
  },
  {
    question: 'Posso pedir alterações?',
    answer: 'Sim. Ajustes simples podem ser feitos antes da publicação.',
  },
  {
    question: 'É uma loja virtual?',
    answer:
      'Não. O foco inicial é uma página profissional simples para apresentar seu negócio e gerar contatos. Loja virtual pode ser um projeto separado.',
  },
]

export const icons = {
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Wrench,
}
