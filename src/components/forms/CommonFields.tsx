import { motion } from "framer-motion";
import { User, Phone, Calendar } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

interface CommonFieldsProps {
  formData: {
    name: string;
    surname: string;
    phoneNumber: string;
    dateOfBirth: string;
  };
  onInputChange: (
    field: keyof CommonFieldsProps["formData"],
    value: string
  ) => void;
}

export const CommonFields = ({
  formData,
  onInputChange,
}: CommonFieldsProps) => {
  return (
    <>
      {/* Name and Surname */}
      <motion.div
        className="grid md:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="space-y-2">
          <Label htmlFor="name" className="flex items-center gap-2">
            <User className="w-4 h-4" />
            First Name *
          </Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => onInputChange("name", e.target.value)}
            placeholder="Enter your first name"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="surname" className="flex items-center gap-2">
            <User className="w-4 h-4" />
            Last Name *
          </Label>
          <Input
            id="surname"
            value={formData.surname}
            onChange={(e) => onInputChange("surname", e.target.value)}
            placeholder="Enter your last name"
            required
          />
        </div>
      </motion.div>

      {/* Phone and Date of Birth */}
      <motion.div
        className="grid md:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="space-y-2">
          <Label htmlFor="phone" className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            Phone Number *
          </Label>
          <Input
            id="phone"
            value={formData.phoneNumber}
            onChange={(e) => onInputChange("phoneNumber", e.target.value)}
            placeholder="Enter your phone number"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="dob" className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Date of Birth *
          </Label>
          <Input
            id="dob"
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) => onInputChange("dateOfBirth", e.target.value)}
            required
          />
        </div>
      </motion.div>
    </>
  );
};
