"use client";

import { motion } from "framer-motion";
import {
  FiSmartphone,
  FiShield,
  FiClock,
  FiAlertTriangle,
  FiHeart,
  FiUserCheck,
  FiFeather,
  FiGlobe,
  FiZap,
  FiSmile,
} from "react-icons/fi";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Navbar simples */}
      <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <div className="text-xl font-bold text-primary flex items-center gap-2">
          <FiSmartphone /> Consciência Digital
        </div>
        <span className="text-sm text-gray-500">Você escaneou o QR code!</span>
      </nav>

      {/* Hero */}
      <section className="relative px-6 pt-20 pb-32 max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
            Uso Responsável das TICs
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Tecnologia da Informação e Comunicação está em toda parte – no
            celular, no trabalho, na escola. Mas você sabe como usá-la com
            sabedoria? Descubra como navegar com consciência e proteger seu
            bem-estar digital.
          </p>
        </motion.div>

        {/* Decoração flutuante */}
        <motion.div
          className="absolute top-10 left-1/2 -translate-x-1/2 opacity-10 pointer-events-none"
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        >
          <FiGlobe className="text-[200px] text-primary" />
        </motion.div>
      </section>

      {/* O que são TICs */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl font-bold text-dark mb-4">
              O que são as TICs?
            </h2>
            <p className="text-gray-600 leading-relaxed">
              TIC é a sigla para Tecnologias da Informação e Comunicação. Isso
              inclui celulares, computadores, internet, redes sociais,
              aplicativos, e qualquer ferramenta que nos ajude a nos comunicar e
              acessar informação.
            </p>
            <p className="text-gray-600 mt-3">
              Elas estão no centro da vida moderna: você usa TICs quando manda
              uma mensagem, faz uma videochamada, assiste a um vídeo ou
              pesquisa algo no Google.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="flex justify-center"
          >
            <div className="grid grid-cols-3 gap-6 text-primary">
              <FiSmartphone size={60} />
              <FiGlobe size={60} />
              <FiZap size={60} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Por que se importar */}
      <section className="px-6 py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
        <motion.div
          className="max-w-6xl mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold text-dark mb-12">
            Por que se importar?
          </h2>
        </motion.div>

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: <FiShield className="text-4xl text-primary" />,
              title: "Privacidade",
              text: "Seus dados valem ouro. Saiba como proteger informações pessoais e evitar vazamentos.",
            },
            {
              icon: <FiClock className="text-4xl text-primary" />,
              title: "Tempo de tela",
              text: "O excesso de telas pode afetar o sono, a concentração e os relacionamentos. Equilíbrio é tudo!",
            },
            {
              icon: <FiAlertTriangle className="text-4xl text-primary" />,
              title: "Fake News",
              text: "Nem tudo que está na internet é verdade. Aprenda a identificar notícias falsas.",
            },
            {
              icon: <FiSmile className="text-4xl text-primary" />,
              title: "Cyberbullying",
              text: "Respeito no mundo digital é tão importante quanto no mundo real. Não propague ódio.",
            },
            {
              icon: <FiHeart className="text-4xl text-primary" />,
              title: "Bem-estar digital",
              text: "Tecnologia deve melhorar sua vida, não dominá-la. Cultive hábitos saudáveis online.",
            },
            {
              icon: <FiUserCheck className="text-4xl text-primary" />,
              title: "Pegada digital",
              text: "Tudo o que você faz na internet deixa rastros. Construa uma reputação positiva.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow flex flex-col items-center text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              custom={index}
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Dicas práticas */}
      <section className="px-6 py-16 bg-white">
        <motion.div
          className="max-w-6xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold text-dark mb-12 text-center">
            Dicas para um uso responsável
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto grid gap-6">
          {[
            {
              icon: <FiShield className="text-2xl text-secondary" />,
              tip: "Use senhas fortes e únicas para cada serviço. Ative a verificação em duas etapas sempre que possível.",
            },
            {
              icon: <FiClock className="text-2xl text-secondary" />,
              tip: "Defina horários para desconectar. Experimente desligar notificações pelo menos 1 hora antes de dormir.",
            },
            {
              icon: <FiFeather className="text-2xl text-secondary" />,
              tip: "Antes de compartilhar uma notícia, verifique a fonte e a data. Se parecer sensacionalista, desconfie.",
            },
            {
              icon: <FiHeart className="text-2xl text-secondary" />,
              tip: "Pratique a empatia online. Pense: eu falaria isso pessoalmente? Se não, não poste.",
            },
            {
              icon: <FiGlobe className="text-2xl text-secondary" />,
              tip: "Revise suas configurações de privacidade nas redes sociais e limite o que estranhos podem ver.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="flex items-start gap-5 p-5 bg-light rounded-xl"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInUp}
              custom={i}
            >
              <div className="mt-1">{item.icon}</div>
              <p className="text-gray-700 text-lg leading-relaxed">{item.tip}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Curiosidades */}
      <section className="px-6 py-16 bg-dark text-white">
        <motion.div
          className="max-w-6xl mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-bold mb-6">Você sabia?</h2>
        </motion.div>

        <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-8">
          {[
            "90% de todos os dados digitais foram criados apenas nos últimos 2 anos.",
            "Passamos, em média, 6h40min por dia na internet. Isso equivale a mais de 100 dias por ano!",
            "Cerca de 30% das pessoas já compartilharam uma notícia falsa sem perceber.",
            "Uma postagem apagada ainda pode ser encontrada em arquivos da internet (Wayback Machine, prints).",
          ].map((fact, i) => (
            <motion.div
              key={i}
              className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-lg flex items-start gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInUp}
              custom={i}
            >
              <FiZap className="text-3xl text-yellow-400 shrink-0" />
              <p>{fact}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Chamada para ação */}
      <section className="px-6 py-20 bg-gradient-to-r from-primary to-secondary text-center">
        <motion.div
          className="max-w-2xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeInUp}
        >
          <h2 className="text-4xl font-extrabold text-white mb-6">
            Comece hoje mesmo!
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Pequenas mudanças nos seus hábitos digitais podem proteger sua
            privacidade, melhorar sua saúde mental e tornar a internet um lugar
            mais seguro para todos.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.cert.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-primary font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition"
            >
              Dicas de segurança (CERT.br)
            </a>
            <a
              href="https://www.safernet.org.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/20 text-white border border-white/40 font-semibold px-8 py-3 rounded-full hover:bg-white/30 transition"
            >
              SaferNet Brasil
            </a>
          </div>
        </motion.div>
      </section>

      {/* Rodapé */}
      <footer className="px-6 py-6 bg-dark text-gray-400 text-center text-sm">
        <p>© {new Date().getFullYear()} Uso Consciente das TICs. Folder digital – escaneie e compartilhe.</p>
      </footer>
    </div>
  );
}