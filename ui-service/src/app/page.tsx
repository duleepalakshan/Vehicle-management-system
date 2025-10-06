'use client';

import { useEffect, useState, FormEvent } from 'react';
import { useLazyQuery, gql } from '@apollo/client';
import { toast } from 'sonner';
import socket from '@/lib/socket';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlusCircle, Search, XCircle } from 'lucide-react'; 
import Link from 'next/link';
import { DataTable } from '@/components/data-table/data-table';
import { columns, Vehicle } from '@/components/data-table/columns';
//ui-service/src/page.tsx
// 🔹 CHANGED: Added a proper type for the notification payload
interface BatchCompleteNotification {
  jobType: string;
  details: { count?: number };
}

// --- GraphQL Queries ---
const LIST_VEHICLES = gql`
  query ListVehicles($page: Int!) {
    vehicles(page: $page) {
      id
      car_make
      car_model
      vin
      manufactured_date
      ageOfVehicle
    }
  }
`;

const SEARCH_VEHICLES = gql`
  query SearchVehicles($model: String!) {
    searchVehicles(model: $model) {
      id
      car_make
      car_model
      vin
      manufactured_date
      ageOfVehicle
    }
  }
`;

export default function DashboardPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [searchTerm, setSearchTerm] = useState(''); 

  const [loadInitialVehicles, { loading: initialLoading, error: initialError }] = useLazyQuery(LIST_VEHICLES, {
    onCompleted: (data) => setVehicles(data.vehicles),
    fetchPolicy: "network-only", 
  });

  const [search, { loading: searchLoading, error: searchError }] = useLazyQuery(SEARCH_VEHICLES, {
    onCompleted: (data) => setVehicles(data.searchVehicles),
  });

  useEffect(() => {
    loadInitialVehicles({ variables: { page: 1 } });
  }, [loadInitialVehicles]);
  
  useEffect(() => {
    socket.connect();
    socket.on('batchComplete', (notification: BatchCompleteNotification) => {
      toast.success(
        `Job: ${notification.jobType} Completed!`, {
          description: `Processed ${notification.details.count || 0} records. Refreshing data...`
        }
      );
      loadInitialVehicles({ variables: { page: 1 } });
    });

    return () => {
      socket.off('batchComplete');
      socket.disconnect();
    };
  }, [loadInitialVehicles]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault(); 
    if (searchTerm.trim() === '') {
      loadInitialVehicles({ variables: { page: 1 } });
    } else {
      search({ variables: { model: searchTerm } });
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    loadInitialVehicles({ variables: { page: 1 } });
  };
  
  const isLoading = initialLoading || searchLoading;
  const error = initialError || searchError;
  if (error) {
    toast.error("Error loading data", { description: error.message });
  }

  return (
    <main className="container mx-auto py-8 px-4 md:px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Vehicle Data Dashboard
        </h1>
        <div className="flex items-center gap-2">
          <Link href="/upload">
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Upload New File
            </Button>
          </Link>
        </div>
      </div>

      <div className="mb-8">
        <form onSubmit={handleSearch} className="flex items-center gap-2">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by Car Model..."
              className="pl-10 pr-10 w-full" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6"
                onClick={clearSearch}
              >
                <XCircle className="h-4 w-4" />
              </Button>
            )}
          </div>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Searching...' : 'Search'}
          </Button>
        </form>
      </div>

      {isLoading ? (
        <div className="border rounded-lg p-8 text-center text-muted-foreground">
          <p>Loading vehicle data...</p>
        </div>
      ) : (
        <DataTable columns={columns} data={vehicles} />
      )}
    </main>
  );
}
