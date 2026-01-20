import { useState, useEffect } from "react";
import { Users, Scale, AlertCircle, TrendingUp } from "lucide-react";
import { AuthService } from "../../services/auth.service";
import { Button } from "../../components/ui/button";

export default function Statistics() {
    const [stats, setStats] = useState({
        avocats: { count: 0, by_ville: [], top_experience: [] },
        huissiers: { count: 0, by_ville: [] }
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [avocatsRes, huissiersRes] = await Promise.all([
                    AuthService.api.get("/avocats/stats"),
                    AuthService.api.get("/huissiers/stats")
                ]);
                setStats({
                    avocats: avocatsRes.data,
                    huissiers: huissiersRes.data
                });
            } catch (error) {
                console.error("Failed to fetch stats", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) return <div className="p-8 text-center text-gray-500">Loading statistics...</div>;

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard Statistics</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                     <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                        <Users className="h-8 w-8" />
                     </div>
                     <div>
                        <p className="text-sm text-gray-500 font-medium">Total Avocats</p>
                        <h3 className="text-2xl font-bold text-gray-900">{stats.avocats.count}</h3>
                     </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
                     <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                        <Scale className="h-8 w-8" />
                     </div>
                     <div>
                        <p className="text-sm text-gray-500 font-medium">Total Huissiers</p>
                        <h3 className="text-2xl font-bold text-gray-900">{stats.huissiers.count}</h3>
                     </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                        <h3 className="font-semibold text-gray-800">Avocats by City</h3>
                        <Users className="h-4 w-4 text-gray-400" />
                    </div>
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-600 font-medium uppercase text-xs">
                            <tr>
                                <th className="px-6 py-3">City</th>
                                <th className="px-6 py-3 text-right">Count</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                             {stats.avocats.by_ville.length === 0 ? (
                                <tr><td colSpan="2" className="px-6 py-4 text-center text-gray-500">No data</td></tr>
                             ) : (
                                stats.avocats.by_ville.map((item, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50/50">
                                        <td className="px-6 py-3 font-medium text-gray-900">{item.ville || 'Unknown'}</td>
                                        <td className="px-6 py-3 text-right text-gray-600">{item.count}</td>
                                    </tr>
                                ))
                             )}
                        </tbody>
                    </table>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                        <h3 className="font-semibold text-gray-800">Huissiers by City</h3>
                        <Scale className="h-4 w-4 text-gray-400" />
                    </div>
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-600 font-medium uppercase text-xs">
                            <tr>
                                <th className="px-6 py-3">City</th>
                                <th className="px-6 py-3 text-right">Count</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {stats.huissiers.by_ville.length === 0 ? (
                                <tr><td colSpan="2" className="px-6 py-4 text-center text-gray-500">No data</td></tr>
                             ) : (
                                stats.huissiers.by_ville.map((item, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50/50">
                                        <td className="px-6 py-3 font-medium text-gray-900">{item.ville || 'Unknown'}</td>
                                        <td className="px-6 py-3 text-right text-gray-600">{item.count}</td>
                                    </tr>
                                ))
                             )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                    <h3 className="font-semibold text-gray-800">Top 3 Most Experienced Avocats</h3>
                    <TrendingUp className="h-4 w-4 text-gray-400" />
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-600 font-medium uppercase text-xs">
                            <tr>
                                <th className="px-6 py-3">Rank</th>
                                <th className="px-6 py-3">Name</th>
                                <th className="px-6 py-3">Speciality</th>
                                <th className="px-6 py-3 text-right">Experience (Years)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                             {stats.avocats.top_experience.length === 0 ? (
                                <tr><td colSpan="4" className="px-6 py-4 text-center text-gray-500">No data</td></tr>
                             ) : (
                                stats.avocats.top_experience.map((avocat, idx) => (
                                    <tr key={avocat.id} className="hover:bg-gray-50/50">
                                        <td className="px-6 py-3 font-bold text-gray-400">#{idx + 1}</td>
                                        <td className="px-6 py-3 font-medium text-gray-900">{avocat.name}</td>
                                        <td className="px-6 py-3 text-gray-600">{avocat.specialite}</td>
                                        <td className="px-6 py-3 text-right font-bold text-blue-600">{avocat.experience}</td>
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
