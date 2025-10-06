import { useEffect, useState, useRef } from "react";
import { Dialog } from "@headlessui/react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { createUser, updateUser } from "../redux/usersSlice";
import EducationModal from "./modals/EducationModal";
import ExperienceModal from "./modals/ExperienceModal";
import { PrimaryButton, SecondaryButton } from "./ui/button/Button";

export default function UserFormModal({ isOpen, onClose, initialData }) {
  const dispatch = useDispatch();
  const dateInputRef = useRef();
  const { register, handleSubmit, watch, setValue, reset } = useForm({
    defaultValues: initialData || {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      dob: "",
      address: "",
      education: [],
      experience: [],
    },
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        dob: "",
        address: "",
        education: [],
        experience: [],
      });
    }
  }, [initialData, reset, isOpen]);

  const [showEduModal, setShowEduModal] = useState(false);
  const [showExpModal, setShowExpModal] = useState(false);

  const saveEducation = (edu) => {
    const current = watch("education");
    setValue("education", [...current, { ...edu, id: Date.now() }]);
    setShowEduModal(false);
  };

  const saveExperience = (exp) => {
    const current = watch("experience");
    setValue("experience", [...current, { ...exp, id: Date.now() }]);
    setShowExpModal(false);
  };

  const onSubmit = (data) => {
    if (initialData) {
      dispatch(updateUser({ id: initialData?.id, data }));
    } else {
      dispatch(createUser(data));
    }
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-3xl p-6 mx-4 overflow-y-auto max-h-[90vh]">
        <Dialog.Title className="text-2xl font-semibold text-gray-800 mb-4 border-b pb-2">
          {initialData ? "Edit Profile" : "Add Profile"}
        </Dialog.Title>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600">First Name</label>
              <input
                {...register("firstName")}
                placeholder="First Name"
                className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600">Last Name</label>
              <input
                {...register("lastName")}
                placeholder="Last Name"
                className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600">Email</label>
              <input
                {...register("email")}
                placeholder="Email"
                className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600">Phone</label>
              <input
                {...register("phone")}
                placeholder="Phone"
                className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-600">Date of Birth</label>
            <input
              {...register("dob")}
              type="date"
              className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              ref={(el) => (dateInputRef.current = el)}
              onClick={() => dateInputRef.current.showPicker()}
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Address</label>
            <textarea
              {...register("address")}
              placeholder="Address"
              className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="bg-gray-50 border rounded-lg p-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-medium text-gray-700">Education</h3>
              <PrimaryButton
                buttonType="button"
                buttonLabel="+ Add Education"
                buttonClick={() => setShowEduModal(true)}
              />
            </div>
            <div className="space-y-2">
              {watch("education")?.length === 0 && (
                <p className="text-gray-500 text-sm">No education added yet.</p>
              )}
              {watch("education")?.map((e) => (
                <div
                  key={e.id}
                  className="border rounded-md p-3 bg-white hover:shadow-sm transition"
                >
                  <h4 className="font-semibold text-gray-800">
                    {e.degree} in {e.fieldOfStudy}
                  </h4>
                  <p className="text-gray-600">{e.school}</p>
                  <p className="text-sm text-gray-500">
                    {e.startMonth} {e.startYear} - {e.endMonth} {e.endYear}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 border rounded-lg p-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-medium text-gray-700">Experience</h3>

              <PrimaryButton
                buttonType="button"
                buttonLabel="+ Add Experience"
                buttonClick={() => setShowExpModal(true)}
              />
            </div>
            <div className="space-y-2">
              {watch("experience")?.length === 0 && (
                <p className="text-gray-500 text-sm">
                  No experience added yet.
                </p>
              )}
              {watch("experience")?.map((e) => (
                <div
                  key={e.id}
                  className="border rounded-md p-3 bg-white hover:shadow-sm transition"
                >
                  <h4 className="font-semibold text-gray-800">
                    {e.title} at {e.company}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {e.startMonth} {e.startYear} -{" "}
                    {e.isCurrent ? "Present" : `${e.endMonth} ${e.endYear}`}
                  </p>
                  <p className="text-sm text-gray-500">{e.location}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t pt-4">
            <SecondaryButton
              buttonType="submit"
              buttonLabel="Cancel"
              buttonClick={onClose}
            />
            <PrimaryButton buttonType="submit" buttonLabel="Save" />
          </div>
        </form>

        {showEduModal && (
          <EducationModal
            isOpen={showEduModal}
            onClose={() => setShowEduModal(false)}
            onSave={saveEducation}
          />
        )}
        {showExpModal && (
          <ExperienceModal
            isOpen={showExpModal}
            onClose={() => setShowExpModal(false)}
            onSave={saveExperience}
          />
        )}
      </div>
    </Dialog>
  );
}
