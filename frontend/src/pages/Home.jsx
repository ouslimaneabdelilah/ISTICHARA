import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Gavel, Scale, MapPin, ArrowRight, Menu, X, Shield, Users, Clock } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://istichara.test";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("avocats");
  
  const [searchTerm, setSearchTerm] = useState("");
  const [minExperience, setMinExperience] = useState("");

  const [specFilter, setSpecFilter] = useState("");

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);


  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const endpoint = activeTab === "avocats" ? "/avocats" : "/huissiers";
        
        const params = {
            page: currentPage,
            limit: 9, 
            name: searchTerm || undefined,
            experience: minExperience || undefined,
        };
        
        if(activeTab === 'avocats' && specFilter) params.specialite = specFilter;
        if(activeTab === 'huissiers' && specFilter) params.types_actes = specFilter;

        const response = await axios.get(`${API_URL}${endpoint}`, { params });
        
        if (response.data.data) {
            setResults(response.data.data);
            setTotalPages(response.data.pages);

        } else {
            setResults(response.data);
        }

      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [activeTab, currentPage, searchTerm, minExperience, specFilter]); // Debouncing would be better in prod

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">

      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Shield className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-700">
                ISTICHARA
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Home</a>
              <a href="#search" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Find Expert</a>
              <a href="#features" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Services</a>
              <Link to="/login">
                <Button variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50">
                   Professional Login
                </Button>
              </Link>
            </div>

            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </nav>


      <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 opacity-30 transform translate-x-1/3 -translate-y-1/3">
           <div className="w-[800px] h-[800px] rounded-full bg-gradient-to-br from-blue-400 to-purple-400 blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 mb-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
            Expert Legal Consultation <br className="hidden sm:block" />
            <span className="text-blue-600">Made Simple.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-gray-500 mb-10 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-150">
            Connect with top-tier Avocats and Huissiers de Justice across the country. Reliable, fast, and professional assistance at your fingertips.
          </p>
          

            <div id="search" className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl shadow-blue-900/5 border border-gray-100 p-6 animate-in fade-in zoom-in-95 duration-700 delay-300">
                <div className="flex justify-center mb-6">
                     <div className="flex p-1 bg-gray-100 rounded-xl">
                        <button
                            onClick={() => { setActiveTab("avocats"); setCurrentPage(1); }}
                            className={`px-6 py-2.5 text-sm font-semibold rounded-lg transition-all ${activeTab === "avocats" ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-900"}`}
                        >
                            Find Avocats
                        </button>
                        <button
                            onClick={() => { setActiveTab("huissiers"); setCurrentPage(1); }}
                             className={`px-6 py-2.5 text-sm font-semibold rounded-lg transition-all ${activeTab === "huissiers" ? "bg-white text-purple-600 shadow-sm" : "text-gray-500 hover:text-gray-900"}`}
                        >
                            Find Huissiers
                        </button>
                     </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="md:col-span-2 relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                            placeholder="Search by name..."
                            className="pl-9 bg-gray-50 border-gray-200"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    
                    <div>
                        <Input
                            type="number"
                            placeholder="Min Experience (Years)"
                            className="bg-gray-50 border-gray-200"
                            value={minExperience}
                            onChange={(e) => setMinExperience(e.target.value)}
                        />
                    </div>

                    <div>
                         {activeTab === 'avocats' ? (
                             <select 
                                className="flex h-10 w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                                value={specFilter}
                                onChange={(e) => setSpecFilter(e.target.value)}
                             >
                                <option value="">Speciality...</option>
                                <option value="Droit pénal">Droit pénal</option>
                                <option value="civil">Civil</option>
                                <option value="famille">Famille</option>
                                <option value="affaires">Affaires</option>
                             </select>
                         ) : (
                             <select
                                className="flex h-10 w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600"
                                value={specFilter}
                                onChange={(e) => setSpecFilter(e.target.value)}
                             >
                                <option value="">Act Type...</option>
                                <option value="signification">Signification</option>
                                <option value="exécution">Exécution</option>
                                <option value="constats">Constats</option>
                             </select>
                         )}
                    </div>
                </div>
            </div>
        </div>
      </div>


      <div className="bg-gray-50 py-16 min-h-[600px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold mb-8 text-gray-800">
                 Available {activeTab === 'avocats' ? 'Avocats' : 'Huissiers'}
            </h2>
          
          {loading ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {[1,2,3].map(i => (
                    <div key={i} className="h-48 bg-gray-200 rounded-xl animate-pulse"></div>
                 ))}
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.length === 0 ? (
                <div className="col-span-full text-center py-20 text-gray-500">
                    <Search className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                    <p className="text-lg">No results found matching your criteria.</p>
                </div>
              ) : (
                results.map((item) => (
                  <div key={item.id} className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          {item.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 line-clamp-1">{item.name}</h3>
                          <div className="flex items-center text-sm text-gray-500 gap-1">
                             <MapPin className="h-3 w-3" />
                             {item.ville || "Location N/A"}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                       <div className="flex items-center text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
                          {activeTab === 'avocats' ? (
                            <>
                                <Gavel className="h-4 w-4 mr-2 text-blue-500" />
                                <span className="font-medium">{item.specialite}</span>
                            </>
                          ) : (
                            <>
                                <Scale className="h-4 w-4 mr-2 text-purple-500" />
                                <span className="font-medium">{item.type_actes}</span>
                            </>
                          )}
                       </div>
                       
                       {activeTab === 'avocats' && item.experience && (
                           <div className="flex items-center text-sm text-gray-500">
                               <Clock className="h-4 w-4 mr-2" />
                               {item.experience} years experience
                           </div>
                       )}
                    </div>

                    <Button className="w-full bg-gray-900 group-hover:bg-blue-600 transition-colors text-white">
                        Book Consultation
                    </Button>
                  </div>
                ))
              )}
            </div>
          )}

          {!loading && results.length > 0 && (
             <div className="mt-12 flex justify-center gap-2">
                <Button 
                    variant="outline" 
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                >
                    Previous
                </Button>
                <div className="flex items-center px-4 font-medium text-gray-600">
                    Page {currentPage} of {totalPages}
                </div>
                <Button 
                    variant="outline" 
                    disabled={currentPage >= totalPages}
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                >
                    Next
                </Button>
             </div>
          )}
        </div>
      </div>


      <footer className="bg-gray-900 text-gray-400 py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
               <p className="mb-4 text-lg font-semibold text-white">ISTICHARA</p>
               <p className="text-sm">© 2026 LegalTech Solutions. All rights reserved.</p>
          </div>
      </footer>
    </div>
  );
}
