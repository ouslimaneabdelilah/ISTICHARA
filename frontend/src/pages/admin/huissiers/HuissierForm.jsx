import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, Save } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { HuissierService } from "../../../services/huissier.service";
import { VilleService } from "../../../services/ville.service";
import { Alert, AlertDescription, AlertTitle } from "../../../components/ui/alert";

export default function HuissierForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cities, setCities] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    types_actes: "signification",
    ville_id: "" 
  });

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      setInitialLoading(true);
      const [citiesData] = await Promise.all([
        VilleService.getAll(),
        isEditing ? HuissierService.getById(id) : Promise.resolve(null)
      ]);

      setCities(citiesData || []);

      if (isEditing) {
         const data = await HuissierService.getById(id);
         setFormData({
            name: data.name || "",
            types_actes: data.type_actes || "signification",
            ville_id: citiesData.find(c => c.name === data.ville)?.id || ""
         });
      }
    } catch (err) {
      console.error("Failed to load data", err);
      setError("Failed to load necessary data.");
    } finally {
      setInitialLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isEditing) {
        await HuissierService.update(id, formData);
      } else {
        await HuissierService.create(formData);
      }
      navigate("/dashboard/huissiers");
    } catch (err) {
      console.error("Failed to save huissier", err);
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
          onClick={() => navigate("/dashboard/huissiers")}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            {isEditing ? "Edit Huissier" : "Create New Huissier"}
          </h1>
          <p className="text-sm text-gray-500">
            {isEditing ? "Update existing huissier details." : "Add a new huissier to the platform."}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 lg:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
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
                placeholder="Ex. Maitre Karim Alami"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-gray-50/50"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
            <Button 
              type="button" 
              variant="outline"
              onClick={() => navigate("/dashboard/huissiers")}
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 min-w-[120px]" disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : (isEditing ? "Save Changes" : "Create Huissier")}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
