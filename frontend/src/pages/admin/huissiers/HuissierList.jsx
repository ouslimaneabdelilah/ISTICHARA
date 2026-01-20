import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Search, Pencil, Trash2, Loader2, MapPin, Scale } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { AuthService } from "../../../services/auth.service";

export default function HuissierList() {
  const [huissiers, setHuissiers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchHuissiers();
  }, []);

  const fetchHuissiers = async () => {
    try {
       const res = await AuthService.api.get("/huissiers");
       if (res.data.data) {
           setHuissiers(res.data.data);
       } else {
           setHuissiers(res.data);
       }
    } catch (error) {
      console.error("Failed to fetch huissiers", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this huissier?")) {
      try {
        await AuthService.api.delete(`/huissiers/${id}`);
        setHuissiers(huissiers.filter(h => h.id !== id));
      } catch (error) {
        console.error("Failed to delete huissier", error);
        alert("Failed to delete huissier");
      }
    }
  };

  const filteredHuissiers = huissiers.filter(h => 
    h.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.type_actes?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.ville?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Huissiers Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage, add, and update huissiers de justice.</p>
        </div>
        <Link to="/dashboard/huissiers/create">
          <Button className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20">
            <Plus className="h-4 w-4 mr-2" />
            Add New Huissier
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search by name, acts, or city..." 
              className="pl-10 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
             <thead className="bg-gray-50 text-gray-600 font-medium uppercase text-xs tracking-wider">
              <tr>
                <th className="px-6 py-4">Professional info</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Acts Types</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                 <tr>
                    <td colSpan="4" className="px-6 py-12 text-center">
                        <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto" />
                        <p className="mt-2 text-gray-500">Loading directory...</p>
                    </td>
                 </tr>
              ) : filteredHuissiers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                    <div className="mx-auto h-12 w-12 text-gray-300 mb-3 bg-gray-50 rounded-full flex items-center justify-center">
                        <Search className="h-6 w-6" />
                    </div>
                    No huissiers found matching your search.
                  </td>
                </tr>
              ) : (
                filteredHuissiers.map((huissier) => (
                  <tr key={huissier.id} className="hover:bg-gray-50/80 transition-colors group">
                    <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                                {huissier.name.charAt(0)}
                            </div>
                            <div className="font-semibold text-gray-900">{huissier.name}</div>
                        </div>
                    </td>
                    <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-gray-600 bg-gray-100/50 w-fit px-2.5 py-1 rounded-full text-xs font-medium">
                            <MapPin className="h-3 w-3" />
                            {huissier.ville || 'Not specified'}
                        </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                       <div className="flex items-center gap-1.5">
                            <Scale className="h-3 w-3 text-gray-400" />
                            {huissier.type_actes}
                       </div>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                       <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => navigate(`/dashboard/huissiers/edit/${huissier.id}`)}
                        className="text-gray-400 hover:text-blue-600 hover:bg-blue-50"
                       >
                         <Pencil className="h-4 w-4" />
                       </Button>
                       <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleDelete(huissier.id)}
                        className="text-gray-400 hover:text-red-600 hover:bg-red-50"
                       >
                         <Trash2 className="h-4 w-4" />
                       </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
