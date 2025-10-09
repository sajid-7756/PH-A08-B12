import { toast } from "react-toastify";

const getInstalled = () => {
  try {
    const data = localStorage.getItem("installed");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading installed apps:", error);
    return [];
  }
};

const setInstalled = (app) => {
  try {
    const installed = getInstalled();
    const isDuplicate = installed.some((item) => item.id === app.id);

    if (isDuplicate) {
      toast.warning(`${app.title} is already installed`);
      return;
    }

    const updatedInstalled = [...installed, app];
    localStorage.setItem("installed", JSON.stringify(updatedInstalled));
    toast.success(`${app.title} installed successfully`);
  } catch (error) {
    console.error("Error setting installed app:", error);
  }
};

const removeInstalled = (app) => {
  try {
    const installed = getInstalled();
    const updatedInstalled = installed.filter((item) => item.id !== app.id);
    localStorage.setItem("installed", JSON.stringify(updatedInstalled));
    toast.info(`${app.title} uninstalled`);
  } catch (error) {
    console.error("Error removing installed app:", error);
  }
};

export { getInstalled, setInstalled, removeInstalled };
