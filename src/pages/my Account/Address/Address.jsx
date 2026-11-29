import { API_BASE_URL } from "../../../data/apiBaseUrl";
import AddressForm from "./AddressForm";
import "./Address.css";
import { useContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { AuthContext } from "../../../context/Context";
import { toast } from "react-toastify";
import { toastIcons } from "../../../data/toastIcons.js";

function Address({ checkout = false, selectedAddressId = null, onSelectAddress }) {

  let { user, setUser } = useContext(AuthContext);
  let [onShow, setOnShow] = useState(false);
  let [data, setData] = useState({
    id: uuidv4(),
    label: "",
    firstName: "",
    lastName: "",
    company: "",
    street: "",
    city: "",
    zipCode: "",
    email: "",
    phone: "",
    country: "",
    state: "",
  });

  const userId = user?.id;
  let [isEditing, setIsEditing] = useState(false);
  let [dataAddress, setDataAddress] = useState([]);

  function handleOnShow(value) {
    setOnShow(value);
  }

  const [savingAddress, setSavingAddress] = useState(false);
  const [addAddressError, setAddAddressError] = useState("");
  const [editAddressError, setEditAddressError] = useState("");
  const [deletingAddressId, setDeletingAddressId] = useState(null);
  const [deleteAddressError, setDeleteAddressError] = useState("");
  const [savingDefault, setSavingDefault] = useState(false);
  const [defaultAddressError, setDefaultAddressError] = useState("");
  const defaultAddressId = user?.defaultAddressId;
  const addressBusy = savingAddress || deletingAddressId !== null || savingDefault;

  
  function handleDataAddress(data) {
    async function AddAddress(params) {
      if (addressBusy || userId == null) return;
      setSavingAddress(true);
      setAddAddressError("");
      try {
        const response = await fetch(`${API_BASE_URL}/addresses`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...params, userId }),
        });
        if (!response.ok) throw new Error("Could not add the address");

        const addData = await response.json();
        setDataAddress((oldAddress) => [...oldAddress, addData]);
        onSelectAddress?.(addData);
        handleOnShow(false);
        createEmptyAddress();
        toast.success("Address added.", { icon: toastIcons.addressAdded });

      } catch {
        setAddAddressError("Could not save your address. Please try again.");
      } finally {
        setSavingAddress(false);
      }
      
    }
    AddAddress(data)
    // setDataAddress([...dataAddress, data]);
    // onSelectAddress?.(data.id);
  }
    function createEmptyAddress(){
      setData({
        id: uuidv4(),
        label: "",
        firstName: "",
        lastName: "",
        company: "",
        street: "",
        city: "",
        zipCode: "",
        email: "",
        phone: "",
        country: "",
        state: "",
      });
    }
  async function handelDelete(addresId) {
    if (addressBusy || userId == null) return;

    setDeletingAddressId(addresId);
    setDeleteAddressError("");
    setDefaultAddressError("");
    try {
      const response = await fetch(`${API_BASE_URL}/addresses/${encodeURIComponent(addresId)}`, {
        method: "DELETE",
      });
      if (!response.ok && response.status !== 404) {
        throw new Error("Could not delete the address");
      }

      setDataAddress((oldAddress) => {
        return oldAddress.filter((addres) => addres.id !== addresId);
      });
      if (selectedAddressId === addresId) onSelectAddress?.(null);
      if (defaultAddressId === addresId) {
        try {
          await saveDefaultAddress(null);
        } catch {
          setDefaultAddressError("The address was deleted, but its default setting could not be cleared. You can select another default address.");
          return;
        }
      }
      toast.success("Address removed.", { icon: toastIcons.addressRemoved });
    } catch {
      setDeleteAddressError("Could not delete the address. Please try again.");
    } finally {
      setDeletingAddressId(null);
    }
  }

  async function handelSaveEdit(editAddres) {
    if (addressBusy || userId == null) return;

    setSavingAddress(true);
    setEditAddressError("");
    const { id, ...fields } = editAddres;
    try {
      const response = await fetch(`${API_BASE_URL}/addresses/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (!response.ok) throw new Error("Could not edit the address");

      const editData = await response.json();
      setDataAddress((oldAddress) => {
        return oldAddress.map((addres) => {
          if (addres.id === id) {
            return editData;
          }
          return addres;
        });
      });
      if (selectedAddressId === id) onSelectAddress?.(editData);
      handleOnShow(false);
      setIsEditing(false);
      createEmptyAddress();
      toast.success("Address updated.", { icon: toastIcons.addressEdited });
    } catch {
      setEditAddressError("Could not save your changes. Please try again.");
    } finally {
      setSavingAddress(false);
    }
  }

  async function saveDefaultAddress(addresId) {
    const response = await fetch(`${API_BASE_URL}/users/${encodeURIComponent(userId)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ defaultAddressId: addresId }),
    });
    if (!response.ok) throw new Error("Could not update the default address");
    setUser((currentUser) => {
      if (currentUser?.id !== userId) return currentUser;
      return { ...currentUser, defaultAddressId: addresId };
    });
  }

  async function handelDefault(addresId) {
    if (addressBusy || userId == null) return;
    setSavingDefault(true);
    setDefaultAddressError("");
    try {
      await saveDefaultAddress(addresId);
      toast.success("Default address updated.", { icon: toastIcons.defaultAddress });
    } catch {
      setDefaultAddressError("Could not set the default address. Please try again.");
    } finally {
      setSavingDefault(false);
    }
  }

  
  let [errorServer, setErrorServer] = useState("");
  let [loding, setLoding] = useState(userId != null);

  useEffect(() => {
    let ignoreResponse = false;

    async function fetchDataAddreess() {
      setErrorServer("");
      setDataAddress([]);

      if (userId == null) {
        setLoding(false);
        return;
      }

      setLoding(true);
      try {
        let response = await fetch(`${API_BASE_URL}/addresses`);
        if (!response.ok) {
          throw new Error("Failed to load addresses");
        }
        let dataServer = await response.json();
        let myAddress = dataServer.filter((d) => d.userId === userId);
        if (!ignoreResponse) setDataAddress(myAddress);
      } catch {
        if (!ignoreResponse) setErrorServer("We could not load your addresses.");
      } finally {
        if (!ignoreResponse) setLoding(false);
      }
    }

    fetchDataAddreess();

    // إذا تغيّر الحساب أو سكّرنا الصفحة، بنتجاهل الرد القديم.
    return () => {
      ignoreResponse = true;
    };
  }, [userId]);

  

  return (
    <section className="account-address w-100">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        {!checkout && <h1 className="account-address__title">Address</h1>}
        <button
          className="account-address__button"
          type="button"
          disabled={loding || addressBusy || userId == null}
          onClick={() => {
            setAddAddressError("");
            handleOnShow(true);
            setIsEditing(false);
          }}
        >
          + Add a new address
        </button>
      </div>
      {loding && (
        <p className="account-address__hint mb-3">Loading your addresses...</p>
      )}
      {errorServer && (
        <p className="account-address__error mb-3">{errorServer}</p>
      )}
      {deleteAddressError && (
        <p className="account-address__error mb-3">{deleteAddressError}</p>
      )}
      {defaultAddressError && (
        <p className="account-address__error mb-3">{defaultAddressError}</p>
      )}
      {checkout && !loding && !errorServer && dataAddress.length === 0 && (
        <p className="account-address__hint mb-3">No delivery addresses yet. Add an address to continue.</p>
      )}
      {/* Static examples only. Add your data and event handlers here. */}
      <div className="row g-3">
        {dataAddress.map((addres) => {
          return (
            <div className="col-12 col-md-6" key={addres.id}>
              <article className={`account-address__card h-100 p-4 d-flex flex-column ${checkout && selectedAddressId === addres.id ? "is-selected" : ""}`}>
                <h2 className="account-address__card-title mb-3">
                  {checkout ? (
                    <label className="account-address__select">
                      <input type="radio" name="delivery-address" value={addres.id} checked={selectedAddressId === addres.id} disabled={addressBusy} onChange={() => onSelectAddress?.(addres)} />
                      {addres.label}
                    </label>
                  ) : addres.label}
                </h2>
                <p className="account-address__name mb-2">{addres.firstName}</p>
                <p>{addres.street}</p>
                <p>
                  {addres.city}, {addres.country}
                </p>
                <p className="mb-2">{addres.phone}</p>
                <p className="text-break mb-3">{addres.email}</p>
                <div className="mt-auto">
                  {addres.id === defaultAddressId ?
                  (
                    <span className="account-address__default d-inline-block mb-3">
                      Default address
                    </span>
                  ) : (
                    <button
                      className="account-address__button mb-3"
                      type="button"
                      disabled={addressBusy}
                      onClick={() => handelDefault(addres.id)}
                    >
                      Set as Default
                    </button>
                  )}

                  <div className="d-flex gap-3">
                    <button
                      className="account-address__text-button"
                      type="button"
                      disabled={addressBusy}
                      onClick={() => {
                        setEditAddressError("");
                        handleOnShow(true);
                        setData(addres);
                        setIsEditing(true);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="account-address__text-button account-address__error"
                      type="button"
                      disabled={addressBusy}
                      onClick={() => handelDelete(addres.id)}
                    >
                      {deletingAddressId === addres.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              </article>
            </div>
          );
        })}

        {/* <div className="col-12 col-md-6">
          <article className="account-address__card h-100 p-4 d-flex flex-column">
            <h2 className="account-address__card-title mb-3">Work</h2>
            <p className="account-address__name mb-2">Ahmad</p>
            <p>24 Example Street</p>
            <p>Ramallah, Palestine</p>
            <p className="mb-2">000-000-0000</p>
            <p className="text-break mb-3">customer@example.test</p>
            <div className="mt-auto">
              <button className="account-address__button mb-3" type="button">
                Set as Default
              </button>
              <div className="d-flex gap-3">
                <button className="account-address__text-button" type="button">
                  Edit
                </button>
                <button
                  className="account-address__text-button account-address__error"
                  type="button"
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        </div> */}
      </div>
      {/* The modal structure is hidden until you add the opening behavior. */}
      <AddressForm
        onShow={onShow}
        handleOnShow={handleOnShow}
        data={data}
        setData={setData}
        addressInfromation={handleDataAddress}
        createEmptyAddress={createEmptyAddress}
        handelSaveEdit={handelSaveEdit}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        savingAddress={savingAddress}
        saveAddressError={isEditing ? editAddressError : addAddressError}
      />
    </section>
  );
}

export default Address;
