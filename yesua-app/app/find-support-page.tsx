"use client";

import { useState } from "react";
import { SupportPageHeader } from "@/components/support-page-header";

export function FindSupportPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"medical" | "psychological" | "legal" | "shelter" | "">("");
  const [resources, setResources] = useState<
    | { id: number; name: string; type: string; description: string; location?: string; contact?: string }
    | null
  >(null);
  const [loading, setLoading] = useState(false);

  // Sample synthetic data
  const allResources = [
    { id: 1, name: "Wellness Center A", type: "Medical", description: "General medical assistance and counseling", location: "Addis Ababa", contact: "+251 123 456 789" },
    { id: 2, name: "Psychological Support B", type: "Psychological", description: "Free psychological counseling services", location: "Addis Ababa", contact: "+251 123 456 790" },
    { id: 3, name: "Legal Aid C", type: "Legal", description: "Legal assistance and advice", location: "Addis Ababa", contact: "+251 123 456 791" },
    { id: 4, name: "Shelter D", type: "Shelter and Protection", description: "Safe shelter and protection services", location: "Addis Ababa", contact: "+251 123 456 792" },
    { id: 5, name: "Wellness Center E", type: "Medical", description: "General medical assistance and counseling", location: "Addis Ababa", contact: "+251 123 456 789" },
    { id: 6, name: "Psychological Support F", type: "Psychological", description: "Free psychological counseling services", location: "Addis Ababa", contact: "+251 123 456 790" },
  ];

  const filteredResources = allResources.filter((resource) => {
    const matchesSearch =
      resource.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      !selectedCategory || resource.type.toLowerCase() === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-warmCream">
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg border border-[#edf1ef] p-6 md:p-8">
          <SupportPageHeader title="Find Support" backHref="/support-welcome" />

          {/* Search and Filters */}
          <div className="mb-8">
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search resources..."
                className="flex-1 px-4 py-3 rounded-md border border-[#dfe7e4] focus:ring-2 focus:ring-deepTeal focus:outline-none"
                aria-label="Search resources"
              />
              <button
                onClick={() => setSelectedCategory("")}
                className="px-4 py-3 rounded-lg bg-deepTeal text-white font-medium hover:bg-[#206a5f] transition-colors"
                aria-label="Clear filter"
              >
                All
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setSelectedCategory("medical")}
                className={selectedCategory === "medical"
                  ? "px-4 py-3 rounded-lg bg-deepTeal text-white font-medium"
                  : "px-4 py-3 rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                }
                aria-label="Medical filter"
              >
                Medical
              </button>
              <button
                onClick={() => setSelectedCategory("psychological")}
                className={selectedCategory === "psychological"
                  ? "px-4 py-3 rounded-lg bg-deepTeal text-white font-medium"
                  : "px-4 py-3 rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                }
                aria-label="Psychological filter"
              >
                Psychological
              </button>
              <button
                onClick={() => setSelectedCategory("legal")}
                className={selectedCategory === "legal"
                  ? "px-4 py-3 rounded-lg bg-deepTeal text-white font-medium"
                  : "px-4 py-3 rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                }
                aria-label="Legal filter"
              >
                Legal
              </button>
              <button
                onClick={() => setSelectedCategory("shelter")}
                className={selectedCategory === "shelter"
                  ? "px-4 py-3 rounded-lg bg-deepTeal text-white font-medium"
                  : "px-4 py-3 rounded-lg border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                }
                aria-label="Shelter filter"
              >
                Shelter and Protection
              </button>
            </div>
          </div>

          {/* Resources or states */}
          {loading ? (
            <div className="py-16 text-center">
              <span className="animate-spin h-8 w-8 mx-auto border-2 border-deepTeal rounded-br opacity-75" />
            </div>
          ) : filteredResources.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-zinc-600">
                No resources found. Try adjusting your search or filters.
              </p>
            </div>
          ) : filteredResources.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <div
                  key={resource.id}
                  className="group bg-white rounded-lg shadow-sm p-5 md:p-6 hover:shadow-md transition-shadow cursor-pointer"
                >
                  <h3 className="text-lg font-medium text-deepCharcoal mb-2">
                    {resource.name}
                  </h3>
                  <p className="text-zinc-500 text-sm mb-3">
                    {resource.description}
                  </p>
                  {resource.location && (
                    <p className="text-zinc-500 text-xs mb-2">
                      📍 {resource.location}
                    </p>
                  )}
                  {resource.contact && (
                    <p className="text-zinc-500 text-xs">
                      📞 {resource.contact}
                    </p>
                  )}
                  <button
                    className="mt-3 w-full text-left text-sm text-deepTeal font-medium"
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </main>

    </div>
  );
}