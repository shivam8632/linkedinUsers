import React, { Fragment, useState, useEffect } from "react";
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
const skillSuggestions = [
  "React",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Tailwind",
  "Redux",
];
const mediaSuggestions = ["Portfolio.pdf", "Transcript.pdf", "Certificate.png"];

export default function EducationModal({
  isOpen,
  onClose,
  onSave,
  initialData,
}) {
  const [edu, setEdu] = useState(
    initialData || {
      school: "",
      degree: "",
      fieldOfStudy: "",
      startMonth: "",
      startYear: "",
      endMonth: "",
      endYear: "",
      grade: "",
      activities: "",
      description: "",
      skills: [],
      media: [],
    }
  );
  const [showSkillInput, setShowSkillInput] = useState(false);
  const [showMediaInput, setShowMediaInput] = useState(false);
  const [skillQuery, setSkillQuery] = useState("");
  const [mediaQuery, setMediaQuery] = useState("");

  useEffect(() => {
    if (initialData) setEdu(initialData);
  }, [initialData]);

  function handleChange(e) {
    const { name, value } = e.target;
    setEdu((s) => ({ ...s, [name]: value }));
  }
  const addSkill = (s) => {
    if (!edu.skills.includes(s))
      setEdu((e) => ({ ...e, skills: [...e.skills, s] }));
    setSkillQuery("");
    setShowSkillInput(false);
  };
  const removeSkill = (s) =>
    setEdu((e) => ({ ...e, skills: e.skills.filter((x) => x !== s) }));
  const addMedia = (m) => {
    if (!edu.media.includes(m))
      setEdu((e) => ({ ...e, media: [...e.media, m] }));
    setMediaQuery("");
    setShowMediaInput(false);
  };
  const removeMedia = (m) =>
    setEdu((e) => ({ ...e, media: e.media.filter((x) => x !== m) }));

  function submit(e) {
    e.preventDefault();
    onSave({ ...edu, id: edu.id || Date.now().toString() });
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
              <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded bg-white p-6 text-left align-middle shadow-xl transition-all">
                <Dialog.Title className="text-lg font-medium mb-3">
                  {initialData ? "Edit Education" : "Add Education"}
                </Dialog.Title>

                <form
                  onSubmit={submit}
                  className="space-y-3 max-h-[70vh] overflow-y-auto pr-2"
                >
                  <input
                    name="school"
                    value={edu.school}
                    onChange={handleChange}
                    placeholder="School"
                    className="w-full p-2 border rounded"
                    required
                  />
                  <input
                    name="degree"
                    value={edu.degree}
                    onChange={handleChange}
                    placeholder="Degree"
                    className="w-full p-2 border rounded"
                  />
                  <input
                    name="fieldOfStudy"
                    value={edu.fieldOfStudy}
                    onChange={handleChange}
                    placeholder="Field of study"
                    className="w-full p-2 border rounded"
                  />

                  <div className="flex gap-2">
                    <select
                      name="startMonth"
                      value={edu.startMonth}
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
                      value={edu.startYear}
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

                  <div className="flex gap-2">
                    <select
                      name="endMonth"
                      value={edu.endMonth}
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
                      value={edu.endYear}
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

                  <input
                    name="grade"
                    value={edu.grade}
                    onChange={handleChange}
                    placeholder="Grade"
                    className="w-full p-2 border rounded"
                  />
                  <textarea
                    name="activities"
                    value={edu.activities}
                    onChange={handleChange}
                    placeholder="Activities and societies"
                    className="w-full p-2 border rounded"
                  />
                  <textarea
                    name="description"
                    value={edu.description}
                    onChange={handleChange}
                    placeholder="Description"
                    className="w-full p-2 border rounded"
                  />

                  {/* skills */}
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
                      {edu.skills.map((s) => (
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
                              onClick={() => {
                                addSkill(skillQuery);
                              }}
                            >
                              Add "{skillQuery}"
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* media */}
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
                      {edu.media.map((m) => (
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
                              onClick={() => {
                                addMedia(mediaQuery);
                              }}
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
