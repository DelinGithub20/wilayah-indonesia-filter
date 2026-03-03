import { createBrowserRouter, RouterProvider, useLoaderData, useSearchParams } from "react-router-dom";
import type { AllData } from "./types/region";
import Sidebar from "./components/Sidebar";
import { Breadcrumb } from "./components/Breadcrumb";
import { MainContent } from "./components/MainContent";

const regionLoader = async (): Promise<AllData> => {
  const res = await fetch('/data/indonesia_regions.json');
  return res.json();
};

const RegionFilterPage = () => {
  const allData = useLoaderData() as AllData;
  const [searchParams, setSearchParams] = useSearchParams();

  const pId = searchParams.get("province");
  const rId = searchParams.get("regency");
  const dId = searchParams.get("district");

  const availableRegencies = allData.regencies.filter(r => String(r.province_id) === pId);
  const availableDistricts = allData.districts.filter(d => String(d.regency_id) === rId);

  const selProv = allData.provinces.find(p => String(p.id) === pId);
  const selReg = allData.regencies.find(r => String(r.id) === rId);
  const selDist = allData.districts.find(d => String(d.id) === dId);

  const handleUpdate = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set(key, value);
    if (key === "province") { params.delete("regency"); params.delete("district"); }
    if (key === "regency") { params.delete("district"); }
    setSearchParams(params);
  };

  const breadcrumbPath = [selProv, selReg, selDist].filter(Boolean).map(x => x!.name);
  const contentLevels = [
    { label: "Provinsi", name: selProv?.name },
    { label: "Kota / Kabupaten", name: selReg?.name },
    { label: "Kecamatan", name: selDist?.name }
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar 
        provinces={allData.provinces}
        regencies={availableRegencies}
        districts={availableDistricts}
        selectedIds={{ pId, rId, dId }}
        onUpdate={handleUpdate}
        onReset={() => setSearchParams({})}
      />
      <div className="flex-1 flex flex-col">
        <Breadcrumb path={breadcrumbPath} />
        <MainContent levels={contentLevels} />
      </div>
    </div>
  );
}; 

const router = createBrowserRouter([{ path: "/", element: <RegionFilterPage />, loader: regionLoader }]);

export default function App() {
  return <RouterProvider router={router} />;
}