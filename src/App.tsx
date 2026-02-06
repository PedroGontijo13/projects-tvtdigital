import { WhatsAppButton } from "./components/Buttons";
import { Card, IconType } from "./components/Cards"
import BgLogo from './assets/bg_logo.svg'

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
    <div className="min-h-screen bg-green md:bg-[url('./assets/bg-img.png')] bg-cover bg-center flex items-center justify-center p-4">
      <div className="bg-white/15 backdrop-blur-[42px] rounded-3xl p-8 max-w-2xl w-full">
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
        <img src={BgLogo} alt="Eco Gold Logo" className="w-15 h-10.25 mx-auto mt-8" />
      </div>
    </div>
  )
}

export default App
