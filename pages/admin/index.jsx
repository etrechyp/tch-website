import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState, useMemo } from "react";
import AdminDashboard from "/layout/admin/AdminDashboard";
import Spin from "/layout/shared/spin";

//icons for drawer / mui
import DashboardIcon from "@mui/icons-material/Dashboard";
import SellIcon from "@mui/icons-material/Sell";
import StoreIcon from "@mui/icons-material/Store";
import CategoryIcon from "@mui/icons-material/Category";
import PeopleIcon from "@mui/icons-material/People";

//sections for view options in admin panel
import DashboardSection from "/layout/admin/sections/Dashboard";
import ProductsSection from "/layout/admin/sections/newProduct";
import UsersSection from "/layout/admin/sections/user";
import CategorySection from "/layout/admin/sections/Categories";
import StoresSection from "/layout/admin/sections/Stores";

const renderSection = (currentSection) => {
  switch (currentSection) {
    case "Dashboard":
      return <DashboardSection />;
    case "Product":
      return <ProductsSection />;
    case "Categories":
      return <CategorySection />;
    case "Stores":
      return <StoresSection />;
    case "Users":
      return <UsersSection />;
    default:
      return <h5>page not found</h5>;
  }
};

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { query } = router;

  // Utiliza useMemo para evitar cambios innecesarios en dirPaths
  const dirPaths = useMemo(() => ["Dashboard", "Product", "Stores", "Categories", "Users"], []);

  const [currentSection, setCurrentSection] = useState("");

  const icons = [
    <DashboardIcon key={0} />,
    <SellIcon key={1} />,
    <StoreIcon key={2} />,
    <CategoryIcon key={3} />,
    <PeopleIcon key={4} />,
  ];

  useEffect(() => {
    if (status === "unauthenticated" && !session) {
      router.push("/admin/login");
    }

    if (query.view) {
      const view = dirPaths.filter(
        (view) => view.toLowerCase() === query["view"].toLowerCase()
      );
      if (view.length > 0) {
        setCurrentSection(view[0]);
      }
    } else {
      setCurrentSection("Dashboard");
    }
  }, [dirPaths, query, router, session, status]);

  if (status === "unauthenticated") {
    return <h3 style={{ m: 1, p: 1, textAlign: "center" }}>Unauthenticated</h3>;
  }

  if (status === "loading") {
    return <Spin />;
  }

  return (
    <AdminDashboard
      session={session}
      icons={icons}
      dirPaths={dirPaths}
      currentSection={currentSection}
      renderSection={renderSection(currentSection)}
    />
  );
}
