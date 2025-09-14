import { Certificate, Credit } from "../../Components/CertificateCard";

export default function CreditsCertificates() {
  return (
    <div className="ml-[-230px] mt-30 p-6">
      <h1 className="text-2xl font-bold mb-6">Credits & Certificates</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Credits Card */}
        <Credit/>

        {/* Certificate Card */}
        <Certificate/>
      </div>
    </div>
  );
}

