import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
  deleteEducation,
  deleteExperience,
} from "../redux/usersSlice";
import {
  PlusIcon,
  TrashIcon,
  PencilSquareIcon,
} from "@heroicons/react/24/outline";
import UserFormModal from "./UserFormModal";
import { PrimaryButton } from "./ui/button/Button";

export default function UserList() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((s) => s.users);
  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    if (status === "idle") dispatch(fetchUsers());
  }, [status, dispatch]);

  const onSave = async (data) => {
    if (editing)
      await dispatch(updateUser({ id: editing.id, payload: data })).unwrap();
    else await dispatch(createUser(data)).unwrap();
    setOpenForm(false);
  };

  return (
    <div className="mx-auto p-6">
      <div className="flex justify-between items-center mb-6 border-b-2 border-gray-200 pb-4">
        <h1 className="text-2xl font-semibold text-gray-800">User Profiles</h1>
        <PrimaryButton
          buttonType="button"
          buttonLabel="Add User"
          buttonIconVisible={true}
          buttonIcon={<PlusIcon className="w-5 h-5" />}
          buttonClick={() => {
            setEditing(null);
            setOpenForm(true);
          }}
        />
      </div>

      {status === "loading" && <div>Loading...</div>}

      <div className="flex flex-wrap items-start gap-4">
        {items?.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-lg shadow border border-gray-100 p-5 hover:shadow-md transition"
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  {user.firstName} {user.lastName}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {user.email} • {user.phone}
                </p>
                <p className="text-sm text-gray-500 mt-1">{user.address}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditing(user);
                    setOpenForm(true);
                  }}
                  className="p-1 bg-transparent hover:bg-gray-100 rounded"
                >
                  <PencilSquareIcon className="w-5 h-5 text-blue-600" />
                </button>
                <button
                  onClick={() => dispatch(deleteUser(user.id))}
                  className="p-1 bg-transparent hover:bg-gray-100 rounded"
                >
                  <TrashIcon className="w-5 h-5 text-red-500" />
                </button>
              </div>
            </div>

            {/* Education */}
            <div className="mt-4">
              <h3 className="font-medium text-gray-800 mb-2">Education</h3>
              {user.education?.length ? (
                <ul className="space-y-2">
                  {user.education.map((e, i) => (
                    <li
                      key={i}
                      className="border rounded p-3 bg-gray-50 relative"
                    >
                      <div className="font-semibold">{e.degree}</div>
                      <div className="text-sm text-gray-600">{e.school}</div>
                      <div className="text-xs text-gray-500">
                        {e.startMonth} {e.startYear} - {e.endMonth} {e.endYear}
                      </div>
                      <button
                        onClick={() => {
                          dispatch(
                            deleteEducation({ userId: user.id, eduId: e.id })
                          );
                        }}
                        className="p-1 bg-transparent hover:bg-gray-100 absolute top-[10px] right-[10px]"
                      >
                        <TrashIcon className="w-5 h-5 text-red-500" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500">No education added</p>
              )}
            </div>

            {/* Experience */}
            <div className="mt-4">
              <h3 className="font-medium text-gray-800 mb-2">Experience</h3>
              {user.experience?.length ? (
                <ul className="space-y-2">
                  {user.experience.map((e, i) => (
                    <li
                      key={i}
                      className="border rounded p-3 bg-gray-50 relative"
                    >
                      <div className="font-semibold">{e.title}</div>
                      <div className="text-sm text-gray-600">{e.company}</div>
                      <div className="text-xs text-gray-500">
                        {e.startMonth} {e.startYear} -{" "}
                        {e.isCurrent ? "Present" : `${e.endMonth} ${e.endYear}`}
                      </div>
                      <button
                        onClick={() => {
                          dispatch(
                            deleteExperience({ userId: user.id, expId: e.id })
                          );
                        }}
                        className="p-1 bg-transparent hover:bg-gray-100 absolute top-[10px] right-[10px]"
                      >
                        <TrashIcon className="w-5 h-5 text-red-500" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500">No experience added</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <UserFormModal
        isOpen={openForm}
        onClose={() => setOpenForm(false)}
        onSave={onSave}
        initialData={editing}
      />
    </div>
  );
}
