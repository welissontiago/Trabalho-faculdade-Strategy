import { Component, signal } from '@angular/core';

interface FaqItem {
  pergunta: string;
  resposta: string;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.css',
})
export class FaqComponent {
  /** Índice do item aberto. -1 = todos fechados. */
  openIndex = signal<number>(-1);

  toggle(index: number): void {
    this.openIndex.update((current) => (current === index ? -1 : index));
  }

  isOpen(index: number): boolean {
    return this.openIndex() === index;
  }

  faqs: FaqItem[] = [
    {
      pergunta: 'O que é a BrainStrategy?',
      resposta:
        'A BrainStrategy é uma plataforma de gestão de conhecimento empresarial que centraliza o aprendizado, os processos e a documentação da sua empresa em um único lugar, de forma segura, prática e rápida.',
    },
    {
      pergunta: 'Como a plataforma ajuda minha equipe a crescer?',
      resposta:
        'Oferecemos trilhas de capacitação, certificações e ferramentas de gestão inteligente que transformam o conhecimento da sua equipe em vantagem competitiva real.',
    },
    {
      pergunta: 'Preciso instalar algum software?',
      resposta:
        'Não. A BrainStrategy é 100% online e acessível direto pelo navegador, de qualquer dispositivo e a qualquer hora.',
    },
    {
      pergunta: 'Meus dados estão seguros?',
      resposta:
        'Sim. Utilizamos criptografia e boas práticas de segurança para garantir que todo o conhecimento da sua empresa fique protegido.',
    },
    {
      pergunta: 'A plataforma serve para empresas de qualquer porte?',
      resposta:
        'Com certeza! Empresas de todos os portes podem usar a BrainStrategy para impulsionar seu crescimento e organizar seu conhecimento.',
    },
    {
      pergunta: 'Como faço para começar?',
      resposta:
        'Basta entrar em contato pelo formulário abaixo ou criar sua conta. Nossa equipe acompanha você em toda a implantação.',
    },
  ];
}
