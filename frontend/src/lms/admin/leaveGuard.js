// The dashboard sidebar stays usable while a module is being edited, so anything that
// navigates away asks first when there are unsaved changes.
let unsaved = false;

export const setUnsaved = (value) => { unsaved = value; };

export const confirmLeave = () => {
  if (unsaved && !window.confirm('Leave without saving your changes?')) return false;
  unsaved = false;
  return true;
};
