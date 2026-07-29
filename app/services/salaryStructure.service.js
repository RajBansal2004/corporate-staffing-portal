import api from "./api";

/*
|--------------------------------------------------------------------------
| Get All Salary Structures
|--------------------------------------------------------------------------
*/

export const getSalaryStructures = async (params = {}) => {
    const res = await api.get("/salary-structures", {
        params,
    });

    return res.data;
};

/*
|--------------------------------------------------------------------------
| Create Salary Structure
|--------------------------------------------------------------------------
*/

export const createSalaryStructure = async (data) => {

    const res = await api.post("/salary-structures", data);

    return res.data;

};

/*
|--------------------------------------------------------------------------
| Update Salary Structure
|--------------------------------------------------------------------------
*/

export const updateSalaryStructure = async (id, data) => {

    const res = await api.put(`/salary-structures/${id}`, data);

    return res.data;

};

/*
|--------------------------------------------------------------------------
| Delete Salary Structure
|--------------------------------------------------------------------------
*/

export const deleteSalaryStructure = async (id) => {

    const res = await api.delete(`/salary-structures/${id}`);

    return res.data;

};

/*
|--------------------------------------------------------------------------
| Get Single Salary Structure
|--------------------------------------------------------------------------
*/

export const getSalaryStructure = async (id) => {

    const res = await api.get(`/salary-structures/${id}`);

    return res.data;

};