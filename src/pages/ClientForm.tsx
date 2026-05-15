import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { motion } from "framer-motion";
import { 
  ChevronLeft, 
  Save, 
  User, 
  Calendar, 
  Shield, 
  AlertCircle
} from "lucide-react";
import { dataService } from "@/lib/data-service";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";

const insuranceTypes = ["Auto", "Home", "Life", "Health", "Business", "Other"];

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  insuranceType: string;
  policyNumber: string;
  provider: string;
  startDate: string;
  expiryDate: string;
  premium: string;
  notes: string;
  status: "Active" | "Pending" | "Expired";
}

const initialForm: FormData = {
  fullName: "",
  phone: "",
  email: "",
  insuranceType: "",
  policyNumber: "",
  provider: "",
  startDate: "",
  expiryDate: "",
  premium: "",
  notes: "",
  status: "Active",
};

export default function ClientForm() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const { user } = useAuth();

  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(isEdit);

  useEffect(() => {
    if (isEdit && id) {
      dataService.getClient(id).then(data => {
        if (data) {
          setForm((prev) => ({
            ...prev,
            ...(data as Record<string, unknown>),
            fullName: (data as { name?: string }).name || prev.fullName
          }));
        }
        setIsLoading(false);
      });
    }
  }, [isEdit, id]);

  const validate = () => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!form.insuranceType) newErrors.insuranceType = "Please select a policy type";
    if (!form.expiryDate) newErrors.expiryDate = "Expiry date is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      toast.error("Please fix the errors before saving", {
        icon: <AlertCircle className="w-4 h-4 text-rose-500" />
      });
      return;
    }
    setIsSubmitting(true);

    try {
      if (isEdit && id) {
        await dataService.updateClient(id, form);
        toast.success("Client profile updated successfully");
        navigate(`/clients/${id}`);
      } else {
        await dataService.createClient({ ...form, agent_id: user?.id });
        toast.success("New client profile created");
        navigate("/clients");
      }
    } catch {
      toast.error("An unexpected error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full px-4 py-3 bg-white border rounded-xl text-[14px] font-medium text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500/40 transition-all ${
      hasError ? "border-rose-300 ring-4 ring-rose-500/5" : "border-gray-100 shadow-sm"
    }`;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-[13px] font-bold text-gray-400 mt-4 uppercase tracking-widest">Loading Profile...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto pb-32">
      {/* 
        ========================================================================
        FORM HEADER
        ======================================================================== 
      */}
      <div className="flex items-center justify-between mb-10 px-2">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full border border-gray-100 bg-white flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-gray-200 transition-all active:scale-90"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-[24px] font-black text-gray-900 tracking-tight">
              {isEdit ? "Edit Profile" : "Create New Client"}
            </h1>
            <p className="text-[13px] text-gray-400 font-medium">
              {isEdit ? `Modifying record for ${form.fullName}` : "Setup a professional profile and policy record"}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-8 px-2">
        {/* PERSONAL IDENTITY */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm"
        >
          <div className="flex items-center gap-2.5 mb-8">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <User className="w-4 h-4" />
            </div>
            <h3 className="text-[15px] font-bold text-gray-900 uppercase tracking-widest">Personal Identity</h3>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2.5">Full Legal Name</label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                placeholder="e.g. Johnathan Alexander Doe"
                className={inputClass(!!errors.fullName)}
              />
              {errors.fullName && <p className="text-[11px] font-bold text-rose-500 mt-2 ml-1">{errors.fullName}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2.5">Contact Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="name@example.com"
                  className={inputClass(!!errors.email)}
                />
              </div>
              <div>
                <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2.5">Mobile Number</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className={inputClass(false)}
                />
              </div>
            </div>
          </div>
        </motion.section>

        {/* POLICY COVERAGE */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm"
        >
          <div className="flex items-center gap-2.5 mb-8">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Shield className="w-4 h-4" />
            </div>
            <h3 className="text-[15px] font-bold text-gray-900 uppercase tracking-widest">Policy Coverage</h3>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2.5">Insurance Line</label>
                <select
                  value={form.insuranceType}
                  onChange={(e) => updateField("insuranceType", e.target.value)}
                  className={inputClass(!!errors.insuranceType)}
                >
                  <option value="">Select Category</option>
                  {insuranceTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2.5">Carrier / Provider</label>
                <input
                  type="text"
                  value={form.provider}
                  onChange={(e) => updateField("provider", e.target.value)}
                  placeholder="e.g. State Farm, Geico..."
                  className={inputClass(false)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2.5">Policy Number</label>
                <input
                  type="text"
                  value={form.policyNumber}
                  onChange={(e) => updateField("policyNumber", e.target.value)}
                  placeholder="POL-XXXXX"
                  className={inputClass(false)}
                />
              </div>
              <div>
                <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2.5">Annual Premium</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                  <input
                    type="text"
                    value={form.premium}
                    onChange={(e) => updateField("premium", e.target.value)}
                    placeholder="0.00"
                    className={inputClass(false) + " pl-8"}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* LIFECYCLE & TIMELINE */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm"
        >
          <div className="flex items-center gap-2.5 mb-8">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
              <Calendar className="w-4 h-4" />
            </div>
            <h3 className="text-[15px] font-bold text-gray-900 uppercase tracking-widest">Lifecycle & Timeline</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2.5">Effective Date</label>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) => updateField("startDate", e.target.value)}
                className={inputClass(false)}
              />
            </div>
            <div>
              <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2.5">Expiration Date</label>
              <input
                type="date"
                value={form.expiryDate}
                onChange={(e) => updateField("expiryDate", e.target.value)}
                className={inputClass(!!errors.expiryDate)}
              />
            </div>
          </div>
        </motion.section>

        {/* AGENT NOTES */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4 ml-2">Private Agent Notes</label>
          <textarea
            value={form.notes}
            onChange={(e) => updateField("notes", e.target.value)}
            placeholder="Document special instructions, claim history, or relationship notes here..."
            rows={5}
            className="w-full p-6 bg-white border border-gray-100 rounded-[32px] text-[14px] font-medium text-gray-900 focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500/40 transition-all shadow-sm resize-none"
          />
        </motion.section>
      </div>

      {/* ACTION BAR */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-100 p-6 z-50">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-6">
          <button 
            onClick={() => navigate(-1)}
            className="text-[14px] font-bold text-gray-500 hover:text-gray-900 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="h-14 px-10 bg-gray-900 text-white rounded-2xl font-bold text-[14px] shadow-xl shadow-gray-900/20 active:scale-95 transition-all flex items-center gap-3 disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Save className="w-5 h-5" />
            )}
            {isEdit ? "Update Client Profile" : "Save Client Record"}
          </button>
        </div>
      </div>
    </div>
  );
}
