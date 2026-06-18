import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Painel } from './components/Painel';

interface UsuarioAutenticado {
  nome: string;
  email: string;
  perfil: 'Aluno' | 'Professor';
}

export default function App() {
  const [usuarioLogado, setUsuarioLogado] = useState<UsuarioAutenticado | null>(null);
  const [modoCadastro, setModoCadastro] = useState(false);
  const [mensagemErro, setMensagemErro] = useState('');
  const [mensagemSucesso, setMensagemSucesso] = useState('');

  // Estados dos formulários
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [perfil, setPerfil] = useState<'Aluno' | 'Professor'>('Aluno');

  // Efeito Dinâmico do Mouse para Inclinação Realista 3D
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const alternarModo = () => {
    setModoCadastro(!modoCadastro);
    setMensagemErro('');
    setMensagemSucesso('');
  };

  const handleCadastro = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensagemErro(''); setMensagemSucesso('');
    try {
      const response = await fetch('http://localhost:5000/api/cadastro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, senha, perfil }),
      });
      const dados = await response.json();
      if (!response.ok) throw new Error(dados.erro || 'Erro no cadastro.');
      setMensagemSucesso(dados.mensagem);
      setNome(''); setEmail(''); setSenha('');
      setTimeout(() => setModoCadastro(false), 2000);
    } catch (error: any) {
      setMensagemErro(error.message);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensagemErro('');
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha }),
      });
      const dados = await response.json();
      if (!response.ok) throw new Error(dados.erro || 'Erro no login.');
      setUsuarioLogado(dados.usuario);
    } catch (error: any) {
      setMensagemErro(error.message);
    }
  };

  if (usuarioLogado) {
    return <Painel usuario={usuarioLogado} onLogout={() => setUsuarioLogado(null)} />;
  }

  const inputClass = "w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 shadow-3d-sunk transition-all duration-300";

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Luzes de Fundo de Ambiente */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="w-full max-w-md backdrop-blur-xl bg-slate-900/40 border border-white/10 rounded-3xl p-8 shadow-[0_30px_60px_rgba(0,0,0,0.6)] relative z-10"
      >
        {modoCadastro ? (
          /* FORMULÁRIO DE CADASTRO */
          <form onSubmit={handleCadastro} className="space-y-5" style={{ transform: "translateZ(30px)" }}>
            <h2 className="text-3xl font-extrabold text-center tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Criar Nova Conta
            </h2>
            
            {mensagemErro && <div className="p-3 text-sm bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-center">{mensagemErro}</div>}
            {mensagemSucesso && <div className="p-3 text-sm bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-center">{mensagemSucesso}</div>}

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Nome/Vulgo</label>
              <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} required className={inputClass} placeholder="Ex: Joka né vida" />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">E-mail</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={inputClass} placeholder="joaquim@goat.com" />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Senha</label>
              <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required className={inputClass} placeholder="••••••••" />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Perfil</label>
              <select value={perfil} onChange={(e) => setPerfil(e.target.value as any)} className={`${inputClass} cursor-pointer appearance-none`}>
                <option value="Aluno" className="bg-slate-900">🎓 Aluno</option>
                <option value="Professor" className="bg-slate-900">👨‍🏫 Professor (Goat)</option>
              </select>
            </div>

            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full py-3 mt-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg shadow-teal-900/40 hover:brightness-110 transition-all tracking-wide text-sm uppercase">
              Finalizar Registro
            </motion.button>

            <p className="text-center text-xs text-slate-400 pt-2">
              Já faz parte? <span onClick={alternarModo} className="text-blue-400 hover:text-blue-300 font-bold cursor-pointer underline transition-colors">Acesse aqui</span>
            </p>
          </form>
        ) : (
          /* FORMULÁRIO DE LOGIN */
          <form onSubmit={handleLogin} className="space-y-5" style={{ transform: "translateZ(30px)" }}>
            <h2 className="text-3xl font-extrabold text-center tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Portal de Acesso
            </h2>

            {mensagemErro && <div className="p-3 text-sm bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-center">{mensagemErro}</div>}

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Identidade Digital (E-mail)</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={inputClass} placeholder="seu-email@dominio.com" />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Chave de Acesso (Senha)</label>
              <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required className={inputClass} placeholder="••••••••" />
            </div>

            <motion.button whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(59,130,246,0.4)" }} whileTap={{ scale: 0.98 }} type="submit" className="w-full py-3 mt-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-900/40 hover:brightness-110 transition-all tracking-wide text-sm uppercase">
              Autenticar
            </motion.button>

            <p className="text-center text-xs text-slate-400 pt-2">
              Novo por aqui? <span onClick={alternarModo} className="text-blue-400 hover:text-blue-300 font-bold cursor-pointer underline transition-colors">Solicitar conta</span>
            </p>
          </form>
        )}
      </motion.div>
    </div>
  );
}