import { Github, Linkedin, Mail, Phone, ExternalLink, Award, Code, Briefcase, MapPin, Calendar, ArrowRight, Building2, GraduationCap, BookOpen } from 'lucide-react';
import Image from 'next/image';
import StructuredData from './components/StructuredData';
import Navigation from './components/Navigation';

export default function Portfolio() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 text-slate-900">
      <StructuredData />
      
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-indigo-600/20"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-6">
                <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/20 text-blue-200 text-sm font-medium border border-blue-400/20">
                  <MapPin className="w-4 h-4 mr-2" />
                  Available for opportunities
                </span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                  Kapil Kawathekar
                </span>
              </h1>
              <h2 className="text-2xl lg:text-3xl font-semibold mb-6 text-blue-200">
                Senior Software Engineer
              </h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Passionate about building scalable, high-performance backend solutions at the intersection of <strong>Python</strong>, 
                <strong>cloud computing</strong>, and <strong>distributed systems</strong>. Specialized in <strong>API optimization</strong>, 
                <strong>microservices architecture</strong>, and <strong>cloud-native development</strong>.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold group"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#experience"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-blue-400 text-blue-200 rounded-lg hover:bg-blue-400 hover:text-white transition-colors font-semibold"
                >
                  View Experience
                </a>
              </div>
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-blue-700/30">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">4+</div>
                  <div className="text-sm text-blue-200">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">2</div>
                  <div className="text-sm text-blue-200">AWS Certifications</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-1">8</div>
                  <div className="text-sm text-blue-200">Open Source</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative w-80 h-80 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute inset-4 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center">
                  <div className="w-64 h-64 bg-gradient-to-br from-slate-100 to-white rounded-full flex items-center justify-center shadow-2xl overflow-hidden">
                    <Image
                      src="/image.png"
                      alt="Kapil Kawathekar"
                      width={240}
                      height={240}
                      className="rounded-full object-cover w-60 h-60"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">About Me</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Passionate about creating robust, scalable solutions that drive business impact
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-100">
                <Building2 className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">Professional Passion</h3>
                <p className="text-slate-700 leading-relaxed mb-4">
                  💡 Passionate about building <strong>scalable, high-performance backend solutions</strong>, I thrive at the intersection of 
                  <strong>Python, cloud computing, and distributed systems</strong>. With a strong foundation in Django, FastAPI, 
                  Kubernetes, and GCP/AWS, I specialize in optimizing APIs, improving system efficiency, and implementing seamless CI/CD pipelines.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  From crafting <strong>observability solutions with OpenTelemetry</strong> to enhancing API performance and automating workflows, 
                  I drive innovation to streamline engineering processes.
                </p>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-8 rounded-2xl border border-green-100">
                <Code className="w-8 h-8 text-green-600 mb-4" />
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">🛠 What I Bring to the Table</h3>
                <div className="space-y-3 text-slate-700">
                  <div className="flex items-start">
                    <span className="text-green-600 mr-2 text-lg">✔</span>
                    <span>Deep expertise in <strong>Python, Django, Flask, FastAPI, and ReactJS</strong></span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-600 mr-2 text-lg">✔</span>
                    <span>Hands-on experience with <strong>Kubernetes, Docker, Terraform and CI/CD pipelines</strong></span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-600 mr-2 text-lg">✔</span>
                    <span>Database management across <strong>PostgreSQL, MySQL, MongoDB</strong></span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-600 mr-2 text-lg">✔</span>
                    <span>Strong problem-solving mindset with <strong>GFG & LeetCode experience</strong></span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-600 mr-2 text-lg">✔</span>
                    <span><strong>Open-source contributor & tech blogger</strong></span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-8 rounded-2xl border border-orange-100">
                <Award className="w-8 h-8 text-orange-600 mb-4" />
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">🚀 Certifications</h3>
                <p className="text-slate-700 leading-relaxed font-medium">
                  <strong>AWS Certified Solutions Architect & Developer</strong>
                </p>
                <p className="text-slate-600 text-sm mt-2">
                  Let&apos;s connect and build something great together! 🤝
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-2xl border border-purple-100">
                <GraduationCap className="w-8 h-8 text-purple-600 mb-4" />
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">Education</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-slate-900 text-lg">Bachelor of Engineering (IT)</h4>
                    <p className="text-slate-600">Pune University, India • 2016-2020</p>
                    <p className="text-blue-600 font-medium">CGPA: 8.6/10</p>
                    <p className="text-sm text-slate-500 mt-1">Pimpri Chinchwad College of Engineering, Pune</p>
                  </div>
                  <div className="border-t border-slate-200 pt-4">
                    <h4 className="font-semibold text-slate-900">Academic Excellence</h4>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-slate-600">HSC (XII)</span>
                      <span className="font-medium text-slate-900">75.75%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-600">SSC (X)</span>
                      <span className="font-medium text-slate-900">92.80%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">Technical Expertise</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Comprehensive skill set spanning backend development, cloud infrastructure, and modern DevOps practices
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-blue-200">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Code className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-slate-900">Programming Languages</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  <span className="font-medium">Python</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></span>
                  <span className="font-medium">JavaScript</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  <span className="font-medium">C++</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                  <span className="font-medium">HTML/CSS</span>
                </li>
              </ul>
            </div>

            <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-green-200">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Briefcase className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-slate-900">Frameworks & Libraries</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                  <span className="font-medium">Django/DRF</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-teal-500 rounded-full mr-3"></span>
                  <span className="font-medium">FastAPI</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-gray-700 rounded-full mr-3"></span>
                  <span className="font-medium">Flask</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></span>
                  <span className="font-medium">React.js</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  <span className="font-medium">Node.js/Express</span>
                </li>
              </ul>
            </div>

            <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-purple-200">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Award className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-slate-900">Cloud & DevOps</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                  <span className="font-medium">AWS</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  <span className="font-medium">Google Cloud Platform</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  <span className="font-medium">Docker</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-blue-700 rounded-full mr-3"></span>
                  <span className="font-medium">Kubernetes</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                  <span className="font-medium">Redis</span>
                </li>
              </ul>
            </div>

            <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-orange-200">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ExternalLink className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-slate-900">Databases & Tools</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-blue-700 rounded-full mr-3"></span>
                  <span className="font-medium">PostgreSQL</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                  <span className="font-medium">MySQL</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  <span className="font-medium">MongoDB</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-gray-900 rounded-full mr-3"></span>
                  <span className="font-medium">Git</span>
                </li>
                <li className="flex items-center text-slate-700">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                  <span className="font-medium">Jira</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">Professional Experience</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A proven track record of delivering scalable solutions and driving technical excellence
            </p>
          </div>
          <div className="space-y-12">
            {/* Dialpad */}
            <div className="group relative">
              <div className="absolute left-8 top-16 bottom-0 w-px bg-gradient-to-b from-blue-500 to-transparent"></div>
              <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-8 rounded-2xl border border-blue-100 hover:shadow-lg transition-all duration-300 relative">
                <div className="absolute left-4 top-8 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-white" />
                </div>
                <div className="ml-12">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-1">Senior Software Engineer</h3>
                      <h4 className="text-xl text-blue-600 font-semibold mb-2">Dialpad</h4>
                      <div className="flex items-center text-slate-600 mb-2">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span className="font-medium">Oct 2024 - Present</span>
                      </div>
                    </div>
                  </div>
                  <div className="mb-6">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mr-2 mb-2">
                      Python
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-sm font-medium mr-2 mb-2">
                      Kubernetes
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mr-2 mb-2">
                      GCP
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-800 text-sm font-medium mr-2 mb-2">
                      Docker
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-100 text-red-800 text-sm font-medium mr-2 mb-2">
                      Redis
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-medium mr-2 mb-2">
                      Vector-Observability
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-sm font-medium mr-2 mb-2">
                      OpenTelemetry
                    </div>
                  </div>
                  <ul className="space-y-3 text-slate-700">
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Implemented Kubernetes HPA based on custom metrics for observability infrastructure</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Designed and implemented CI/CD pipelines for smoother deployments for the observability team</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Integrated and developed logs processing pipeline using Vector observability</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Developed and maintained OpenTelemetry integration library for seamless product integration</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Optimized existing API performance by eliminating redundancy and improving code logic</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Urbint */}
            <div className="group relative">
              <div className="absolute left-8 top-16 bottom-0 w-px bg-gradient-to-b from-green-500 to-transparent"></div>
              <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 p-8 rounded-2xl border border-green-100 hover:shadow-lg transition-all duration-300 relative">
                <div className="absolute left-4 top-8 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-white" />
                </div>
                <div className="ml-12">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-1">Senior Software Engineer</h3>
                      <h4 className="text-xl text-green-600 font-semibold mb-2">Urbint</h4>
                      <div className="flex items-center text-slate-600 mb-2">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span className="font-medium">Nov 2023 - Oct 2024</span>
                      </div>
                    </div>
                  </div>
                  <div className="mb-6">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-medium mr-2 mb-2">
                      Python
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-medium mr-2 mb-2">
                      Django REST
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mr-2 mb-2">
                      PostgreSQL
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mr-2 mb-2">
                      GCP
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-800 text-sm font-medium mr-2 mb-2">
                      Docker
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-100 text-red-800 text-sm font-medium mr-2 mb-2">
                      Redis
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-sm font-medium mr-2 mb-2">
                      Kafka
                    </div>
                  </div>
                  <ul className="space-y-3 text-slate-700">
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Implemented comprehensive CRUD endpoints for various product features using Django REST Framework</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Built scalable feature to forward bulk records to third-party services associated with tenants</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Created sophisticated automation engine with rules and actions for automatic data processing</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Developed advanced delayed execution capabilities using Django-Q for automation engine</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Enhanced code efficiency and significantly improved existing API performance metrics</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Quantiphi */}
            <div className="group relative">
              <div className="bg-gradient-to-br from-purple-50 via-white to-pink-50 p-8 rounded-2xl border border-purple-100 hover:shadow-lg transition-all duration-300 relative">
                <div className="absolute left-4 top-8 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-white" />
                </div>
                <div className="ml-12">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-1">Software Engineer</h3>
                      <h4 className="text-xl text-purple-600 font-semibold mb-2">Quantiphi Analytics</h4>
                      <div className="flex items-center text-slate-600 mb-2">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span className="font-medium">Oct 2020 - Nov 2023</span>
                      </div>
                    </div>
                  </div>
                  <div className="mb-6">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mr-2 mb-2">
                      Python
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-medium mr-2 mb-2">
                      Django
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mr-2 mb-2">
                      PostgreSQL
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-sm font-medium mr-2 mb-2">
                      AWS
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-sm font-medium mr-2 mb-2">
                      React
                    </div>
                  </div>
                  <ul className="space-y-3 text-slate-700">
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Built intelligent system to identify applicable benefits for purchase policies</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Maintained daily client interactions for development updates and requirement discussions</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Developed robust microservices using Django REST Framework for CRUD operations and claim reassignments</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Created high-performance API endpoints using Flask, later migrated to FastAPI</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Implemented secure ADFS authentication (OAuth) across all API endpoints</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span>Developed async code using asyncio and aiohttp, <strong>reducing response time by 70-80%</strong></span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span><strong>Reduced processing time from 7-8 business days to 4-6 hours</strong> - delivering massive efficiency gains</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Accomplishments */}
      <section id="certifications" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">Certifications & Achievements</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Recognized expertise and continuous learning in cutting-edge technologies
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-orange-50 via-white to-yellow-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-orange-100">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl flex items-center justify-center mr-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-900">AWS Certifications</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-center justify-between p-4 bg-white rounded-xl border border-orange-100 hover:border-orange-300 transition-colors">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-orange-500 rounded-full mr-4"></div>
                    <div>
                      <span className="font-semibold text-slate-900">AWS Certified Solutions Architect - Associate</span>
                      <p className="text-sm text-slate-600 mt-1">Cloud architecture and best practices expertise</p>
                    </div>
                  </div>
                  <a
                    href="https://www.credly.com/badges/11642ba8-cbee-4be5-8c71-7d51dfe584dc/public_url"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 bg-orange-100 hover:bg-orange-200 rounded-lg transition-colors group"
                    title="View Certificate"
                  >
                    <ExternalLink className="w-5 h-5 text-orange-600 group-hover:scale-110 transition-transform" />
                  </a>
                </li>
                <li className="flex items-center justify-between p-4 bg-white rounded-xl border border-orange-100 hover:border-orange-300 transition-colors">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-orange-500 rounded-full mr-4"></div>
                    <div>
                      <span className="font-semibold text-slate-900">AWS Certified Developer - Associate</span>
                      <p className="text-sm text-slate-600 mt-1">Application development on AWS platform</p>
                    </div>
                  </div>
                  <a
                    href="https://www.credly.com/badges/21c860bc-890c-4080-ac9f-5b9f9d37d358/public_url"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 bg-orange-100 hover:bg-orange-200 rounded-lg transition-colors group"
                    title="View Certificate"
                  >
                    <ExternalLink className="w-5 h-5 text-orange-600 group-hover:scale-110 transition-transform" />
                  </a>
                </li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-green-100">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mr-4">
                  <Code className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-900">Technical Achievements</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start p-4 bg-white rounded-xl border border-green-100">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                  <div>
                    <span className="font-semibold text-slate-900">CodeChef: kapilk007 (2 Star Rating)</span>
                    <p className="text-sm text-slate-600 mt-1">Competitive programming excellence</p>
                  </div>
                </li>
                <li className="flex items-start p-4 bg-white rounded-xl border border-green-100">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                  <div>
                    <span className="font-semibold text-slate-900">Active on HackerRank, LeetCode, GeeksforGeeks</span>
                    <p className="text-sm text-slate-600 mt-1">Consistent problem-solving and skill development</p>
                  </div>
                </li>
                <li className="flex items-start p-4 bg-white rounded-xl border border-green-100">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                  <div>
                    <span className="font-semibold text-slate-900">8 Open Source Contributions - Hacktoberfest 2021</span>
                    <p className="text-sm text-slate-600 mt-1">Community involvement and code contributions</p>
                  </div>
                </li>
                <li className="flex items-start justify-between p-4 bg-white rounded-xl border border-green-100 hover:border-green-300 transition-colors">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                    <div>
                      <span className="font-semibold text-slate-900">Published Medium Blog on Token Validation</span>
                      <p className="text-sm text-slate-600 mt-1">Technical writing and knowledge sharing</p>
                      <p className="text-xs text-slate-500 mt-1">ADFS, Amazon, Google token validation guide</p>
                    </div>
                  </div>
                  <a
                    href="https://kapilkawathekar.medium.com/how-to-validate-access-token-for-adfs-amazon-google-and-how-to-verify-signature-of-access-token-511a24aef567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 bg-green-100 hover:bg-green-200 rounded-lg transition-colors group ml-4"
                    title="Read Article"
                  >
                    <ExternalLink className="w-5 h-5 text-green-600 group-hover:scale-110 transition-transform" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Let&apos;s Connect</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Ready to discuss your next project? I&apos;m always open to new opportunities and exciting challenges.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-slate-800 to-slate-700 p-12 rounded-3xl border border-slate-600 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
              <div className="relative">
                <div className="grid md:grid-cols-2 gap-4 sm:gap-8 mb-12">
                  <a
                    href="mailto:kapilkawathekar8@gmail.com"
                    className="group flex items-center p-4 sm:p-6 bg-slate-800 rounded-2xl hover:bg-slate-700 transition-all duration-300 border border-slate-600 hover:border-blue-500"
                  >
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mr-3 sm:mr-4 group-hover:scale-110 transition-transform flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left min-w-0 flex-1">
                      <div className="font-semibold text-white mb-1">Email</div>
                      <div className="text-slate-300 text-sm sm:text-base break-all">kapilkawathekar8@gmail.com</div>
                    </div>
                  </a>
                  <a
                    href="tel:+918830949808"
                    className="group flex items-center p-4 sm:p-6 bg-slate-800 rounded-2xl hover:bg-slate-700 transition-all duration-300 border border-slate-600 hover:border-green-500"
                  >
                    <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center mr-3 sm:mr-4 group-hover:scale-110 transition-transform flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-white mb-1">Phone</div>
                      <div className="text-slate-300 text-sm sm:text-base">+91 8830949808</div>
                    </div>
                  </a>
                </div>
                <div className="flex justify-center space-x-4">
                  <a
                    href="https://github.com/Kapil-Kawathekar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-slate-800 hover:bg-slate-700 p-4 rounded-2xl transition-all duration-300 border border-slate-600 hover:border-gray-400"
                    title="GitHub Profile"
                  >
                    <Github className="w-8 h-8 text-slate-300 group-hover:text-white group-hover:scale-110 transition-all" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/kapil-kawathekar-0a8118171"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-slate-800 hover:bg-slate-700 p-4 rounded-2xl transition-all duration-300 border border-slate-600 hover:border-blue-400"
                    title="LinkedIn Profile"
                  >
                    <Linkedin className="w-8 h-8 text-slate-300 group-hover:text-blue-400 group-hover:scale-110 transition-all" />
                  </a>
                  <a
                    href="https://kapilkawathekar.medium.com/how-to-validate-access-token-for-adfs-amazon-google-and-how-to-verify-signature-of-access-token-511a24aef567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-slate-800 hover:bg-slate-700 p-4 rounded-2xl transition-all duration-300 border border-slate-600 hover:border-green-400"
                    title="Medium Blog"
                  >
                    <BookOpen className="w-8 h-8 text-slate-300 group-hover:text-green-400 group-hover:scale-110 transition-all" />
                  </a>
                  <a
                    href="https://leetcode.com/Kapil1998/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-slate-800 hover:bg-slate-700 p-4 rounded-2xl transition-all duration-300 border border-slate-600 hover:border-yellow-400"
                    title="LeetCode Profile"
                  >
                    <Code className="w-8 h-8 text-slate-300 group-hover:text-yellow-400 group-hover:scale-110 transition-all" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-950 text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center mr-3">
                <span className="text-lg font-bold text-white">K</span>
              </div>
              <span className="text-xl font-semibold text-white">Kapil Kawathekar</span>
            </div>
            <p className="text-slate-400 mb-6">Senior Software Engineer</p>
            <div className="flex justify-center space-x-8 text-sm">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <a href="#experience" className="hover:text-white transition-colors">Experience</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}