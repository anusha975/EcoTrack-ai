import Navbar from "@/components/Navbar";
import CarbonForm from "@/components/CarbonForm";

export default function Calculator() {
  return (
    <>
      <Navbar />

      <div className="p-10">
        <CarbonForm />
      </div>
    </>
  );
}