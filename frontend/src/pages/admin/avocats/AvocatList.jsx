import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Search, Pencil, Trash2, Loader2, MapPin, Briefcase } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { AuthService } from "../../../services/auth.service";

export default function AvocatList() {
  const [avocats, setAvocats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchAvocats();
  }, []);

  const fetchAvocats = async () => {
    try {
      const response = await AuthService.api.get("/avocats");
      if (response.data.data) {
          setAvocats(response.data.data);
      } else {
          setAvocats(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch avocats", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this avocat?")) {
      try {
        await AuthService.api.delete(`/avocats/${id}`);
        setAvocats(avocats.filter(a => a.id !== id));
      } catch (error) {
        console.error("Failed to delete avocat", error);
        alert("Failed to delete avocat");
      }
    }
  };

  const filteredAvocats = avocats.filter(avocat => 
    avocat.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    avocat.specialite?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    avocat.ville?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Avocats Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage, add, and update legal consultants.</p>
        </div>
        <Link to="/dashboard/avocats/create">
          <Button className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20">
            <Plus className="h-4 w-4 mr-2" />
            Add New Avocat
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search by name, speciality, or city..." 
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
                <th className="px-6 py-4">Experience</th>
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
              ) : filteredAvocats.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                    <div className="mx-auto h-12 w-12 text-gray-300 mb-3 bg-gray-50 rounded-full flex items-center justify-center">
                        <Search className="h-6 w-6" />
                    </div>
                    No avocats found matching your search.
                  </td>
                </tr>
              ) : (
                filteredAvocats.map((avocat) => (
                  <tr key={avocat.id} className="hover:bg-gray-50/80 transition-colors group">
                    <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                                {avocat.name.charAt(0)}
                            </div>
                            <div>
                                <div className="font-semibold text-gray-900">{avocat.name}</div>
                                <div className="text-gray-500 flex items-center gap-1 mt-0.5">
                                    <Briefcase className="h-3 w-3" />
                                    {avocat.specialite}
                                </div>
                            </div>
                        </div>
                    </td>
                    <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-gray-600 bg-gray-100/50 w-fit px-2.5 py-1 rounded-full text-xs font-medium">
                            <MapPin className="h-3 w-3" />
                            {avocat.ville || 'Not specified'}
                        </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                        <span className="font-medium text-gray-900">{avocat.experience}</span> years
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                       <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => navigate(`/dashboard/avocats/edit/${avocat.id}`)}
                        className="text-gray-400 hover:text-blue-600 hover:bg-blue-50"
                       >
                         <Pencil className="h-4 w-4" />
                       </Button>
                       <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleDelete(avocat.id)}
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
