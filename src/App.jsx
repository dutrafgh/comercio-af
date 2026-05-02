import { useState } from 'react';
import { 
  Search, MessageCircle, MapPin, Truck, Utensils, ShoppingCart, 
  Cross, Shirt, Tractor, Scissors, IceCream, Coffee
} from 'lucide-react';

export default function App() {
  const [filtroEntrega, setFiltroEntrega] = useState(false);
  
  const categorias = [
    { icon: Utensils, nome: 'Lanches' },
    { icon: IceCream, nome: 'Picolés' },
    { icon: Tractor, nome: 'Gado & Animais' },
    { icon: Scissors, nome: 'Crochê & Costura' },
    { icon: ShoppingCart, nome: 'Mercados' },
    { icon: Cross, nome: 'Farmácias' },
    { icon: Shirt, nome: 'Roupas' },
    { icon: Coffee, nome: 'Padarias' },
  ];

  const comerciosTeste = [
    {
      id: 1,
      nome: 'Picolé da Tia Ana',
      categoria: 'Picolés',
      hora: '13:00 - 18:00',
      nota: '4.9',
      status: 'Aberto agora',
      img: 'https://images.unsplash.com/photo-1501443761252-a641e0fd0857?w=400',
      entrega: true,
      taxaEntrega: 3.00,
      retiradaLocal: true,
      whatsapp: '33999999999',
      plano: 'trial',
      diasRestantes: 23
    },
    {
      id: 2,
      nome: 'Fazenda São João',
      categoria: 'Gado & Animais',
      hora: '07:00 - 17:00',
      nota: '5.0',
      status: 'Aberto agora',
      img: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=400',
      entrega: false,
      retiradaLocal: true,
      whatsapp: '33888888888',
      plano: 'ativo'
    },
    {
      id: 3,
      nome: 'Ateliê da Vovó',
      categoria: 'Crochê & Costura',
      hora: '08:00 - 17:00',
      nota: '4.8',
      status: 'Fecha às 17:00',
      img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
      entrega: true,
      taxaEntrega: 5.00,
      retiradaLocal: true,
      whatsapp: '33777777777',
      plano: 'trial',
      diasRestantes: 7
    },
  ];

  const comerciosFiltrados = filtroEntrega 
    ? comerciosTeste.filter(c => c.entrega) 
    : comerciosTeste;

  return (
    <div className="min-h-screen bg-[#F8FAF9]">
      <header className="bg-white border-b p-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#00A651] p-2 rounded-lg">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-[#00A651] text-sm">Central do Comércio</p>
              <p className="text-xs text-gray-500">ÁGUAS FORMOSAS - MG</p>
            </div>
          </div>
          <button className="bg-[#00A651] text-white px-4 py-2 rounded-lg text-sm">
            Entrar
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-2">
          Encontre tudo em <span className="text-[#00A651]">Águas Formosas!</span>
        </h1>
        <p className="text-gray-600 mb-4">Gado, picolé, crochê... todo comércio local aqui.</p>
        
        <div className="flex gap-2 mb-3">
          <input 
            placeholder="Busque: gado, picolé, crochê..." 
            className="flex-1 px-4 py-2 border rounded-lg" 
          />
          <button className="bg-[#00A651] text-white px-6 rounded-lg">
            <Search className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-2 mb-6">
          <button 
            className={`px-4 py-2 rounded-lg text-sm border flex items-center gap-1 ${filtroEntrega ? 'bg-[#00A651] text-white border-[#00A651]' : 'bg-white'}`}
            onClick={() => setFiltroEntrega(!filtroEntrega)}
          >
            <Truck className="w-4 h-4" /> Entrega disponível
          </button>
          <button className="px-4 py-2 rounded-lg text-sm border bg-white flex items-center gap-1">
            <MapPin className="w-4 h-4" /> Retirada no local
          </button>
        </div>

        <h2 className="text-xl font-bold mb-3">Categorias</h2>
        <div className="flex md:grid md:grid-cols-8 gap-3 overflow-x-auto pb-4 mb-6">
          {categorias.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <div key={i} className="border rounded-lg p-3 flex flex-col items-center gap-2 min-w-[100px] bg-white hover:border-[#00A651] cursor-pointer">
                <div className="bg-[#E6F7EF] p-2 rounded-xl">
                  <Icon className="w-5 h-5 text-[#00A651]" />
                </div>
                <p className="text-xs font-medium text-center">{cat.nome}</p>
              </div>
            );
          })}
        </div>

        <h2 className="text-xl font-bold mb-3">Destaques - Teste</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {comerciosFiltrados.map((item) => (
            <div key={item.id} className="border rounded-lg overflow-hidden bg-white">
              <div className="relative">
                <img src={item.img} alt={item.nome} className="w-full h-40 object-cover" />
                <span className={`absolute top-2 left-2 px-2 py-1 rounded text-xs text-white ${item.status.includes('Aberto') ? 'bg-[#00A651]' : 'bg-[#FFB800]'}`}>
                  {item.status}
                </span>
                {item.plano === 'trial' && (
                  <span className="absolute top-2 right-2 px-2 py-1 rounded text-xs bg-[#FFB800] text-white">
                    Grátis {item.diasRestantes}d
                  </span>
                )}
              </div>
              <div className="p-3">
                <h3 className="font-bold text-sm mb-1">{item.nome}</h3>
                <p className="text-xs text-gray-500">{item.categoria} • {item.hora}</p>
                <p className="text-xs mb-3">⭐ {item.nota}</p>
                
                <div className="space-y-2">
                  {item.entrega && (
                    <button className="w-full bg-[#00A651] text-white py-2 rounded-lg text-sm flex items-center justify-center gap-1">
                      <Truck className="w-3 h-3" /> 
                      Pedir Entrega {item.taxaEntrega ? `- R$${item.taxaEntrega.toFixed(2)}` : ''}
                    </button>
                  )}
                  
                  {item.retiradaLocal && (
                    <button className="w-full border border-[#00A651] text-[#00A651] py-2 rounded-lg text-sm flex items-center justify-center gap-1">
                      <MapPin className="w-3 h-3" /> Retirar no Local
                    </button>
                  )}

                  <button 
                    className="w-full text-gray-600 py-2 rounded-lg text-sm flex items-center justify-center gap-1 hover:bg-gray-100"
                    onClick={() => window.open(`https://wa.me/55${item.whatsapp}?text=Olá! Vi no Central do Comércio.`)}
                  >
                    <MessageCircle className="w-3 h-3" /> WhatsApp
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-[#FFF9E6] border border-[#FFB800] rounded-lg p-4">
          <p className="font-bold">👋 Comerciante: Teste 30 dias grátis!</p>
          <p className="text-sm text-gray-700">Depois só R$19,90/mês. Se não vender, cancela sem custo.</p>
        </div>
      </div>
    </div>
  );
}