import React, { Fragment, useEffect, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { PrimaryButton, SecondaryButton } from "../ui/button/Button";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const years = Array.from({ length: 60 }, (_, i) => 1980 + i);
const employmentTypes = [
  "Full-time",
  "Part-time",
  "Self-employed",
  "Freelance",
  "Internship",
  "Apprenticeship",
  "Contract",
];
const locationTypes = ["On-site", "Hybrid", "Remote"];
const jobSources = [
  "LinkedIn",
  "Company Website",
  "Referral",
  "Recruiter",
  "Job Board",
  "Other",
];
const skillSuggestions = [
  "React",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Redux",
  "Tailwind",
];
const mediaSuggestions = ["OfferLetter.pdf", "Project.png", "Certificate.pdf"];

export default function ExperienceModal({
  isOpen,
  onClose,
  onSave,
  initialData,
}) {
  const [exp, setExp] = useState(
    initialData || {
      title: "",
      employmentType: "",
      company: "",
      isCurrent: false,
      startMonth: "",
      startYear: "",
      endMonth: "",
      endYear: "",
      location: "",
      locationType: "",
      description: "",
      profileHeadline: "",
      jobSource: "",
      skills: [],
      media: [],
    }
  );
  const [showSkillInput, setShowSkillInput] = useState(false);
  const [showMediaInput, setShowMediaInput] = useState(false);
  const [skillQuery, setSkillQuery] = useState("");
  const [mediaQuery, setMediaQuery] = useState("");

  useEffect(() => {
    if (initialData) setExp(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setExp((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  };

  const addSkill = (s) => {
    if (!exp.skills.includes(s))
      setExp((e) => ({ ...e, skills: [...e.skills, s] }));
    setShowSkillInput(false);
    setSkillQuery("");
  };
  const removeSkill = (s) =>
    setExp((e) => ({ ...e, skills: e.skills.filter((x) => x !== s) }));
  const addMedia = (m) => {
    if (!exp.media.includes(m))
      setExp((e) => ({ ...e, media: [...e.media, m] }));
    setShowMediaInput(false);
    setMediaQuery("");
  };
  const removeMedia = (m) =>
    setExp((e) => ({ ...e, media: e.media.filter((x) => x !== m) }));

  function submit(ev) {
    ev.preventDefault();
    onSave({ ...exp, id: exp.id || Date.now().toString() });
  }

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/40" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded bg-white p-6 text-left shadow-xl">
                <Dialog.Title className="text-lg font-medium mb-3">
                  {initialData ? "Edit Experience" : "Add Experience"}
                </Dialog.Title>

                <form
                  onSubmit={submit}
                  className="space-y-3 max-h-[70vh] overflow-y-auto pr-2"
                >
                  <input
                    name="title"
                    value={exp.title}
                    onChange={handleChange}
                    placeholder="Title (e.g. Senior Frontend Engineer)"
                    className="w-full p-2 border rounded"
                    required
                  />
                  <select
                    name="employmentType"
                    value={exp.employmentType}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                  >
                    <option value="">Employment Type</option>
                    {employmentTypes.map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>

                  <input
                    name="company"
                    value={exp.company}
                    onChange={handleChange}
                    placeholder="Company or organization"
                    className="w-full p-2 border rounded"
                  />
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="isCurrent"
                      checked={exp.isCurrent}
                      onChange={handleChange}
                    />
                    I am currently working in this role
                  </label>

                  <div className="flex gap-2">
                    <select
                      name="startMonth"
                      value={exp.startMonth}
                      onChange={handleChange}
                      className="flex-1 p-2 border rounded"
                    >
                      <option>Start month</option>
                      {months.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                    <select
                      name="startYear"
                      value={exp.startYear}
                      onChange={handleChange}
                      className="flex-1 p-2 border rounded"
                    >
                      <option>Start year</option>
                      {years.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </div>

                  {!exp.isCurrent && (
                    <div className="flex gap-2">
                      <select
                        name="endMonth"
                        value={exp.endMonth}
                        onChange={handleChange}
                        className="flex-1 p-2 border rounded"
                      >
                        <option>End month</option>
                        {months.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                      <select
                        name="endYear"
                        value={exp.endYear}
                        onChange={handleChange}
                        className="flex-1 p-2 border rounded"
                      >
                        <option>End year</option>
                        {years.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <input
                    name="location"
                    value={exp.location}
                    onChange={handleChange}
                    placeholder="Location (city, country)"
                    className="w-full p-2 border rounded"
                  />
                  <select
                    name="locationType"
                    value={exp.locationType}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                  >
                    <option value="">Location Type</option>
                    {locationTypes.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>

                  <textarea
                    name="description"
                    value={exp.description}
                    onChange={handleChange}
                    placeholder="Description"
                    className="w-full p-2 border rounded"
                  />

                  <input
                    name="profileHeadline"
                    value={exp.profileHeadline}
                    onChange={handleChange}
                    placeholder="Profile headline"
                    className="w-full p-2 border rounded"
                  />

                  <select
                    name="jobSource"
                    value={exp.jobSource}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                  >
                    <option value="">Where did you find this job?</option>
                    {jobSources.map((j) => (
                      <option key={j} value={j}>
                        {j}
                      </option>
                    ))}
                  </select>

                  {/* Skills */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="font-semibold">Skills</label>
                      {!showSkillInput && (
                        <PrimaryButton
                          buttonType="button"
                          buttonClick={() => setShowSkillInput(true)}
                          buttonLabel="+ Add Skill"
                        />
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {exp.skills.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-2"
                        >
                          {s}{" "}
                          <button
                            type="button"
                            onClick={() => removeSkill(s)}
                            className="text-xs text-red-600"
                          >
                            x
                          </button>
                        </span>
                      ))}
                    </div>
                    {showSkillInput && (
                      <div className="relative">
                        <input
                          value={skillQuery}
                          onChange={(e) => setSkillQuery(e.target.value)}
                          placeholder="Type skill..."
                          className="w-full p-2 border rounded"
                        />
                        {skillQuery && (
                          <div className="absolute bg-white border rounded w-full mt-1 z-10">
                            {skillSuggestions
                              .filter((s) =>
                                s
                                  .toLowerCase()
                                  .includes(skillQuery.toLowerCase())
                              )
                              .map((s) => (
                                <div
                                  key={s}
                                  className="p-2 hover:bg-gray-100 cursor-pointer"
                                  onClick={() => addSkill(s)}
                                >
                                  {s}
                                </div>
                              ))}
                            <div
                              className="p-2 cursor-pointer text-sm text-gray-600"
                              onClick={() => addSkill(skillQuery)}
                            >
                              Add "{skillQuery}"
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Media */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="font-semibold">Media</label>
                      {!showMediaInput && (
                        <PrimaryButton
                          buttonType="button"
                          buttonClick={() => setShowMediaInput(true)}
                          buttonLabel="+ Add Media"
                        />
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {exp.media.map((m) => (
                        <span
                          key={m}
                          className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center gap-2"
                        >
                          {m}{" "}
                          <button
                            type="button"
                            onClick={() => removeMedia(m)}
                            className="text-xs text-red-600"
                          >
                            x
                          </button>
                        </span>
                      ))}
                    </div>
                    {showMediaInput && (
                      <div className="relative">
                        <input
                          value={mediaQuery}
                          onChange={(e) => setMediaQuery(e.target.value)}
                          placeholder="Type media..."
                          className="w-full p-2 border rounded"
                        />
                        {mediaQuery && (
                          <div className="absolute bg-white border rounded w-full mt-1 z-10">
                            {mediaSuggestions
                              .filter((m) =>
                                m
                                  .toLowerCase()
                                  .includes(mediaQuery.toLowerCase())
                              )
                              .map((m) => (
                                <div
                                  key={m}
                                  className="p-2 hover:bg-gray-100 cursor-pointer"
                                  onClick={() => addMedia(m)}
                                >
                                  {m}
                                </div>
                              ))}
                            <div
                              className="p-2 cursor-pointer text-sm text-gray-600"
                              onClick={() => addMedia(mediaQuery)}
                            >
                              Add "{mediaQuery}"
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <SecondaryButton
                      buttonType="button"
                      buttonClick={onClose}
                      buttonLabel="Cancel"
                    />
                    <PrimaryButton buttonType="submit" buttonLabel="Save" />
                  </div>
                </form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
