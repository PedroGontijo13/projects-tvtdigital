import { WhatsAppButton } from "./components/Buttons";
import { Card, IconType } from "./components/Cards"

function App() {
  const cardsContents: { icon: IconType; content: string }[] = [
    {
      icon: 'correntes',
      content: 'CORRENTES E PULSEIRAS'
    },
    {
      icon: 'aliancas',
      content: 'ANÉIS, MOEDAS E PINGENTES'
    },
    {
      icon: 'brincos',
      content: 'BRINCOS, PEÇAS SEM PAR'
    }
  ]

  return (
    <div className="bg-green backdrop-blur-2xl">
      <div className='text-gold font-heading font-light text-[46px] leading-none text-center'>
        Eco Gold
      </div>
      <div className="py-4">
        <p className="text-gold font-light text-[36px] leading-none text-center uppercase">
          Transforme suas joias em DINHEIRO AINDA HOJE
        </p>
      </div>
      <div className="py-4">
        <p className="text-white font-light text-[24px] leading-none text-center uppercase">
          O QUE COMPRAMOS
        </p>
        <div className="flex flex-col">
          {
            cardsContents.map((card, index) => (
              <Card key={index} icon={card.icon} description={card.content} />
            ))
          }
        </div>
        <div>
          <WhatsAppButton />
        </div>
      </div>
    </div>
  )
}

export default App
