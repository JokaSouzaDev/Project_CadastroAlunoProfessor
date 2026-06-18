import { motion } from 'framer-motion';

interface Usuario {
  nome: string;
  email: string;
  perfil: 'Aluno' | 'Professor';
}

interface PainelProps {
  usuario: Usuario;
  onLogout: () => void;
}

export function Painel({ usuario, onLogout }: PainelProps) {
  const isProfessor = usuario.perfil === 'Professor';

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-tr from-slate-50 via-slate-100 to-zinc-200/80 font-sans antialiased">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl bg-white/70 backdrop-blur-md border border-white/80 rounded-3xl p-10 shadow-[0_20px_50px_rgba(15,23,42,0.06)] overflow-hidden relative"
      >
        {/* Luzes de fundo sutis */}
        <div className={`absolute -right-10 -top-10 w-40 h-40 rounded-full blur-[80px] opacity-10 ${isProfessor ? 'bg-emerald-500' : 'bg-teal-500'}`} />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b border-slate-100 pb-6 relative z-10">
          <div>
            <span className={`inline-block text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md mb-2 ${
              isProfessor ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-teal-50 text-teal-700 border border-teal-100'
            }`}>
              {usuario.perfil}
            </span>
            <h1 className="text-2xl font-light text-slate-800 tracking-tight">
              Seja bem-vindo, <span className="font-normal">{usuario.nome}</span>
            </h1>
            <p className="text-slate-400 text-xs mt-0.5">{usuario.email}</p>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onLogout}
            className="px-4 py-2 text-xs font-medium text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200/70 rounded-xl transition-all duration-300"
          >
            Desconectar
          </motion.button>
        </div>

        <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-6 shadow-inner">
          <h3 className="text-sm font-semibold text-slate-700 mb-1">Serviços Disponíveis</h3>
          
          {isProfessor ? (
            <div>
              <p className="text-slate-500 text-xs mb-6 leading-relaxed">
                Módulo institucional ativo. Prossiga para o gerenciamento de diários e inserção de avaliações acadêmicas.
              </p>
              <motion.button 
                whileHover={{ scale: 1.01, backgroundColor: "#0f766e" }}
                whileTap={{ scale: 0.99 }}
                onClick={() => alert('O goat (JOKA) já lançou pra ti, fica na paz... ')} 
                className="w-full py-3 bg-teal-700 text-white font-medium rounded-xl shadow-md shadow-teal-700/10 text-sm tracking-wide"
              >
                Lançar Notas
              </motion.button>
            </div>
          ) : (
            <div>
              <p className="text-slate-500 text-xs mb-6 leading-relaxed">
                Grade curricular sincronizada. Acesse seu cronograma completo e assista aos conteúdos disponíveis para o seu período.
              </p>
              <motion.button 
                whileHover={{ scale: 1.01, backgroundColor: "#1e293b" }}
                whileTap={{ scale: 0.99 }}
                onClick={() => alert('O goat (JOKA) já estudou pra ti, fica na paz... ')} 
                className="w-full py-3 bg-slate-900 text-white font-medium rounded-xl shadow-md text-sm tracking-wide"
              >
                Acessar Minhas Aulas
              </motion.button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}