import { useState } from 'react'
import { Mail, Phone, MapPin, Github, Linkedin, Code, Briefcase, GraduationCap, Heart, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import profileImage from './assets/pedrosilva.png'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('about')

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-800">Pedro Silva</h1>
            <div className="hidden md:flex gap-6">
              <button 
                onClick={() => scrollToSection('about')}
                className={`text-sm font-medium transition-colors hover:text-slate-900 ${activeSection === 'about' ? 'text-slate-900' : 'text-slate-600'}`}
              >
                Sobre
              </button>
              <button 
                onClick={() => scrollToSection('education')}
                className={`text-sm font-medium transition-colors hover:text-slate-900 ${activeSection === 'education' ? 'text-slate-900' : 'text-slate-600'}`}
              >
                Educação
              </button>
              <button 
                onClick={() => scrollToSection('skills')}
                className={`text-sm font-medium transition-colors hover:text-slate-900 ${activeSection === 'skills' ? 'text-slate-900' : 'text-slate-600'}`}
              >
                Habilidades
              </button>
              <button 
                onClick={() => scrollToSection('projects')}
                className={`text-sm font-medium transition-colors hover:text-slate-900 ${activeSection === 'projects' ? 'text-slate-900' : 'text-slate-600'}`}
              >
                Projetos
              </button>
              <button 
                onClick={() => scrollToSection('experience')}
                className={`text-sm font-medium transition-colors hover:text-slate-900 ${activeSection === 'experience' ? 'text-slate-900' : 'text-slate-600'}`}
              >
                Experiência
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className={`text-sm font-medium transition-colors hover:text-slate-900 ${activeSection === 'contact' ? 'text-slate-900' : 'text-slate-600'}`}
              >
                Contato
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shadow-2xl ring-4 ring-slate-200 animate-fade-in">
            <img 
              src={profileImage} 
              alt="Pedro Silva" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 text-center md:text-left animate-slide-in-right">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
              Pedro Silva
            </h2>
            <p className="text-xl text-slate-600 mb-6">
              Estudante de Desenvolvimento de Sistemas
            </p>
            <p className="text-lg text-slate-700 max-w-2xl leading-relaxed">
              Estudante do 3º ano do Ensino Médio e do curso Técnico em Desenvolvimento de Sistemas na Escola Theodoro de Bona, com 17 anos. Sou prestativo e focado em objetivos, possuindo experiência profissional em funções como caixa/balconista, ajudante de padeiro, servente de pedreiro e repositor, o que demonstra adaptabilidade e versatilidade.
            </p>
            <div className="mt-8 flex gap-4 justify-center md:justify-start">
              <Button onClick={() => scrollToSection('contact')} className="bg-slate-800 hover:bg-slate-700">
                Entre em Contato
              </Button>
              <Button onClick={() => scrollToSection('projects')} variant="outline">
                Ver Projetos
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-slate-800 mb-8 text-center">Sobre Mim</h3>
          <div className="max-w-3xl mx-auto">
            <Card className="shadow-lg">
              <CardContent className="pt-6">
                <p className="text-slate-700 leading-relaxed mb-4">
                  Atualmente, sou estudante do 3º ano do Ensino Médio na Escola Theodoro de Bona, onde também estou cursando o Técnico em Desenvolvimento de Sistemas. Com 17 anos, demonstro ser uma pessoa prestativa e focada em meus objetivos, buscando constantemente o aprimoramento profissional.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  Minha experiência laboral inclui passagens como caixa/balconista, ajudante de padeiro, servente de pedreiro e repositor, o que me proporcionou uma base sólida em diversas áreas e a capacidade de adaptação a diferentes ambientes de trabalho.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-slate-800 mb-8 text-center">Educação</h3>
          <div className="max-w-3xl mx-auto">
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <GraduationCap className="w-6 h-6 text-slate-700" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">Escola Estadual Theodoro de Bona</CardTitle>
                    <CardDescription className="text-base">
                      Técnico em Desenvolvimento de Sistemas
                    </CardDescription>
                    <p className="text-sm text-slate-500 mt-2">3º ano do Ensino Médio</p>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-slate-800 mb-8 text-center">Habilidades</h3>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  Habilidades Técnicas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                    Conhecimentos básicos em Desenvolvimento de Sistemas
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                    Noções de programação
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                    Uso de ferramentas de escritório (Word, Excel, etc.)
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  Habilidades Interpessoais
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                    Comunicação eficaz
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                    Atendimento ao público
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                    Organização e responsabilidade
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                    Trabalho em equipe
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-4xl mx-auto mt-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Idiomas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700">Português (Brasil) - Nativo</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-slate-800 mb-8 text-center">Projetos</h3>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  Site de Vendas de Roupas para Academia
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 mb-4">
                  Desenvolvimento de um site de e-commerce voltado para a venda de roupas e acessórios para academia, com interface intuitiva e responsiva.
                </p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">E-commerce</span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">Web</span>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  Robô Inteligente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 mb-4">
                  Projeto de desenvolvimento de um robô inteligente com funcionalidades automatizadas, explorando conceitos de programação e automação.
                </p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">Automação</span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">IA</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-slate-800 mb-8 text-center">Experiência Profissional</h3>
          <div className="max-w-3xl mx-auto space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <Briefcase className="w-6 h-6 text-slate-700" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">Caixa / Balconista</CardTitle>
                    <CardDescription className="mt-1">
                      Experiência em atendimento ao cliente, operação de caixa e gestão de transações comerciais.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <Briefcase className="w-6 h-6 text-slate-700" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">Ajudante de Padeiro</CardTitle>
                    <CardDescription className="mt-1">
                      Auxílio na produção de pães e produtos de padaria, organização e limpeza do ambiente.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <Briefcase className="w-6 h-6 text-slate-700" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">Servente de Pedreiro</CardTitle>
                    <CardDescription className="mt-1">
                      Auxílio em obras de construção civil, preparação de materiais e suporte às atividades de pedreiro.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-100 rounded-lg">
                    <Briefcase className="w-6 h-6 text-slate-700" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">Repositor</CardTitle>
                    <CardDescription className="mt-1">
                      Organização de produtos em prateleiras, controle de estoque e atendimento ao cliente.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </div>

          <div className="max-w-3xl mx-auto mt-8">
            <Card className="shadow-lg bg-slate-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  Interesses e Hobbies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 mb-2">
                  <strong>Hobbies:</strong> Jogar videogame
                </p>
                <p className="text-slate-700">
                  <strong>Interesse Profissional:</strong> Trabalho múltiplo, sem especificação
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-slate-800 mb-8 text-center">Contato</h3>
          <div className="max-w-3xl mx-auto">
            <Card className="shadow-lg">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-100 rounded-lg">
                      <Phone className="w-5 h-5 text-slate-700" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Telefone</p>
                      <a href="tel:+5541998141475" className="text-slate-800 font-medium hover:text-slate-600">
                        +55 41 998141475
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-100 rounded-lg">
                      <Mail className="w-5 h-5 text-slate-700" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">E-mail</p>
                      <a href="mailto:henrique.silva.pedro1302@escola.pr.gov.br" className="text-slate-800 font-medium hover:text-slate-600">
                        henrique.silva.pedro1302@escola.pr.gov.br
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-100 rounded-lg">
                      <MapPin className="w-5 h-5 text-slate-700" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Endereço</p>
                      <p className="text-slate-800 font-medium">Rua Jacob Gubaua nº507</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-300">
            © 2024 Pedro Silva. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

