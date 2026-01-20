import { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { ArrowLeft, Loader2, Save, Scale, Gavel } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { AuthService } from "../../services/auth.service";
import { HuissierService } from "../../services/huissier.service";
import { VilleService } from "../../services/ville.service";
import { Alert, AlertDescription, AlertTitle } from "../../components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";

export default function ProfessionalForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  const initialType = location.pathname.includes("huissiers") ? "huissier" : "avocat";
  const [activeType, setActiveType] = useState(initialType);
  const isEditing = !!id;

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cities, setCities] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    specialite: "",
    experience: "",
    types_actes: "signification",
    ville_id: "" 
  });

  useEffect(() => {
    const loadData = async () => {
      try {
          setInitialLoading(true);
          if (!isEditing) {
               setFormData(prev => ({
                  ...prev,
                   search: "",
                   specialite: "",
                   experience: "",
                   types_actes: "signification"
               }));
          }
  
          const [citiesData] = await Promise.all([
              VilleService.getAll(),
              isEditing 
                  ? (activeType === 'avocat' 
                      ? AuthService.api.get(`/avocats/${id}`) 
                      : HuissierService.getById(id))
                  : Promise.resolve(null)
          ]);
  
          setCities(citiesData || []);
  
          if (isEditing) {
              let data;
              if (activeType === 'avocat') {
                  const res = await AuthService.api.get(`/avocats/${id}`);
                  data = res.data;
              } else {
                  data = await HuissierService.getById(id);
              }
  
              setFormData({
                  name: data.name || "",
                  specialite: data.specialite || "",
                  experience: data.experience || "",
                  types_actes: data.type_actes || "signification",
                  ville_id: citiesData.find(c => c.name === data.ville)?.id || ""
              });
          }
      } catch (err) {
          console.error("Failed to load data", err);
          setError("Failed to load details. The resource might not exist.");
      } finally {
          setInitialLoading(false);
      }
    };

    loadData();
  }, [id, activeType, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTypeChange = (value) => {
      if (isEditing) return; 
      setActiveType(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (activeType === 'avocat') {
          const payload = {
              name: formData.name,
              specialite: formData.specialite,
              experience: formData.experience,
              ville_id: formData.ville_id
          };
          if (isEditing) {
            await AuthService.api.put(`/avocats/${id}`, payload);
          } else {
            await AuthService.api.post("/avocats", payload);
          }
          navigate("/dashboard/avocats");
      } else {
          const payload = {
            name: formData.name,
            types_actes: formData.types_actes,
            ville_id: formData.ville_id
          };
          if (isEditing) {
            await HuissierService.update(id, payload);
          } else {
            await HuissierService.create(payload);
          }
          navigate("/dashboard/huissiers");
      }
    } catch (err) {
      console.error("Failed to save", err);
      setError(err.response?.data?.errors ? JSON.stringify(err.response.data.errors) : (err.response?.data?.error || "An error occurred while saving."));
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => navigate(activeType === 'avocat' ? "/dashboard/avocats" : "/dashboard/huissiers")}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            {isEditing ? `Edit ${activeType === 'avocat' ? 'Avocat' : 'Huissier'}` : "Register New Professional"}
          </h1>
          <p className="text-sm text-gray-500">
            {isEditing ? "Update professional details." : "Add a new legal expert to the platform."}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 lg:p-8">
        
        {!isEditing && (
            <div className="mb-8">
                <div className="grid w-full grid-cols-2 p-1 bg-gray-100 rounded-lg">
                    <button
                        onClick={() => handleTypeChange("avocat")}
                        className={`flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-md transition-all ${
                            activeType === "avocat" 
                            ? "bg-white text-blue-600 shadow-sm ring-1 ring-gray-200" 
                            : "text-gray-500 hover:text-gray-900"
                        }`}
                    >
                        <Gavel className="w-4 h-4" />
                        Avocat
                    </button>
                    <button
                         onClick={() => handleTypeChange("huissier")}
                         className={`flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-md transition-all ${
                            activeType === "huissier" 
                            ? "bg-white text-purple-600 shadow-sm ring-1 ring-gray-200" 
                            : "text-gray-500 hover:text-gray-900"
                        }`}
                    >
                        <Scale className="w-4 h-4" />
                        Huissier de Justice
                    </button>
                </div>
            </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                {error}
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none text-gray-700">
                Full Name
              </label>
              <Input
                name="name"
                placeholder={activeType === 'avocat' ? "Ex. Maitre Ahmed Benjelloun" : "Ex. Maitre Karim Alami"}
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-gray-50/50"
              />
            </div>

            {activeType === 'avocat' ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none text-gray-700">
                            Speciality
                        </label>
                        <Input
                            name="specialite"
                            placeholder="Ex. Droit des affaires"
                            value={formData.specialite}
                            onChange={handleChange}
                            required
                            className="bg-gray-50/50"
                        />
                    </div>
                    
                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none text-gray-700">
                            Experience (Years)
                        </label>
                        <Input
                            name="experience"
                            type="number"
                            placeholder="Ex. 10"
                            value={formData.experience}
                            onChange={handleChange}
                            className="bg-gray-50/50"
                        />
                    </div>
                </div>
            ) : (
                <div className="space-y-2">
                     <label className="text-sm font-medium leading-none text-gray-700">
                         Type of Acts
                     </label>
                      <select
                         name="types_actes"
                         value={formData.types_actes}
                         onChange={handleChange}
                         className="flex h-10 w-full rounded-md border border-input bg-gray-50/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                     >
                         <option value="signification">Signification</option>
                         <option value="exécution">Exécution</option>
                         <option value="constats">Constats</option>
                     </select>
                 </div>
            )}
           
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none text-gray-700">
                City / Location
              </label>
              <div className="relative">
                <select
                    name="ville_id"
                    value={formData.ville_id}
                    onChange={handleChange}
                    className="flex h-10 w-full rounded-md border border-input bg-gray-50/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <option value="">Select a city...</option>
                    {cities.map(city => (
                        <option key={city.id} value={city.id}>
                            {city.name}
                        </option>
                    ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
            <Button 
              type="button" 
              variant="outline"
              onClick={() => navigate(activeType === 'avocat' ? "/dashboard/avocats" : "/dashboard/huissiers")}
            >
              Cancel
            </Button>
            <Button type="submit" className={`${activeType === 'avocat' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-purple-600 hover:bg-purple-700'} min-w-[120px]`} disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : (isEditing ? "Save Changes" : `Create ${activeType === 'avocat' ? 'Avocat' : 'Huissier'}`)}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
