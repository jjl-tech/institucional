const faqQuestions = [
    {
        id: 1,
        title: 'Quero fazer um site para minha empresa.',
        description: `A Takeizi cria designs de sites com navegação e funcionalidade simples. Nós
        sempre nos esforçamos para superar as expectativas de cada site que
        entregamos aos
        nossos
        clientes. Desenvolvemos projetos de sites de acordo com as necessidades de
        nossos clientes, analisamos concorrentes e pesquisamos os temas mais
        modernos para
        tornar o site simples e objetivo.<br>

        É muito importante para uma empresa hoje ter um site, uma vitrine, 24 horas
        por
        dia, 7 dias por semana, 365 dias por ano, onde você possa mostrar seus
        produtos,
        serviços e aumentar as vendas.<br>

        Se sua empresa já possui um site, podemos avaliar sua navegabilidade e
        usabilidade para melhorar sua funcionalidade e nos esforçar para fazer um
        site com
        boa
        acessibilidade.`
    },
    {
        id: 2,
        title: 'Preciso investir em um site responsivo?',
        description: `Fazer do seu site uma página que pode ser redimensionada e adaptada em qualquer
        dispositivo dá mais credibilidade e confiança ao leitor e ao visitante, que
        poderá encontrar as mesmas características do site em um notebook, em um tablet
        ou mesmo em seu smartphone.<br><br>
        Isso é um site responsivo, um formato que se preocupa com esse tipo de
        conectividade e, de certa forma, com a mobilidade que o usuário precisa nos dias
        de hoje. Além disso, o investimento em um site responsivo aumenta suas chances
        de melhorar seu rankeamento nos mecanismos de busca, como o Google.`
    },
    {
        id: 3,
        title: 'Devo me preocupar com a sua usabilidade do meu site?',
        description: `A usabilidade está diretamente relacionada à experiência que cada usuário tem ao
        entrar no seu site. Ou seja, se ele encontrou o que procurava, se precisou
        procurar pouco, se obteve todas as respostas que buscava.<br><br>
        E, para isso, é fundamental investir em sites organizados, de navegação
        amigável, cores adequadas, fontes legíveis, imagens de qualidade e rapidez de
        carregamento. Além do mais, esse é outro critério avaliado pelos mecanismos de
        busca na hora de disponibilizar suas páginas nos resultados de busca.`
    },
    {
        id: 4,
        title: 'Que informação preciso para me fornecer um orçamento de Criação de Site?',
        description: `Primeiramente precisamos conhecer melhor o seu projeto e o seu negócio, tendo
        uma ideia geral das suas necessidades, através do briefing. Quanto mais detalhes
        tivermos a respeito do seu projeto, desde estilo, cores, modelos de sites que
        gosta, dentre outros, ajudará em um orçamento mais próximo do valor real que
        será investido.`
    },
    {
        id: 5,
        title: 'Terei algum custo recorrente?',
        description: `O único custo recorrente que você sempre vai ter é a hospedagem (a partir de
            R$20) e de domínio (R$40 ao ano), não existe a possibilidade de não ter um custo
            e manter um site online. <br><br>Porém, quando desenvolvemos um website, podemos
            hospedá-lo onde você preferir, inclusive prestamos esse serviço também, mas não
            é obrigatório conosco, vamos deixar funcionando onde você escolher. Inclusive,
            fazemos questão de te ajudar nesse processo.`
    },
    {
        id: 6,
        title: 'O que é hospedagem de site?',
        description: `É o local onde o seu site fica armazenado. Um site nada mais é do que arquivos
        de textos cheios de códigos e imagens, devidamente programados para funcionarem
        corretamente. Para funcionamento do site é necessário que esses arquivos fiquem
        guardados em um computador (servidor de hospedagem) que permita que todas as
        pessoas do mundo o acessem.`
    },
    {
        id: 7,
        title: 'O que é registro de domínio?',
        description: `O registro de domínio é na verdade o endereço da sua empresa na internet, ou
        seja, é fundamental para o fortalecimento da identidade digital da sua empresa,
        pois ela é a extensão do seu espaço físico no meio digital. De preferência deve
        ter um nome fácil e pequeno, de preferência o nome da empresa, como por exemplo:
        www.suaempresa.com.br.`
    }
]


$(document).ready(() => {
    $.each(faqQuestions, (index, value) => {
        $('#accordionFaq').append(
            `<div class="accordion-item">
                <h5 class="accordion-header" id="faq-${index}">
                    <button 
                        class="accordion-button collapsed" 
                        type="button" 
                        data-bs-toggle="collapse"
                        data-bs-target="#flush-${index}" 
                        aria-expanded="false"
                        aria-controls="flush-${index}"
                    >
                        ${value.title}
                    </button>
                </h5>

                <div 
                    id="flush-${index}" 
                    class="accordion-collapse collapse"
                    aria-labelledby="faq-${index}" 
                    data-bs-parent="#accordionFaq"
                >
                    <div class="accordion-body">
                        ${value.description}
                    </div>
                </div>
            </div>
            `
        )
    })
});