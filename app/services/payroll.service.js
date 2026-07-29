import api from "../lib/api";

export const generatePayroll = async (payload) => {

    const { data } = await api.post(
        "/payroll/generate",
        payload
    );

    return data;

};


export const getPayrolls = async (params = {}) => {

    const { data } = await api.get(
        "/payroll",
        {
            params,
        }
    );

    return data;

};


export const getPayroll = async (id) => {

    const { data } = await api.get(
        `/payroll/${id}`
    );

    return data;

};


export const getSalarySlip = async (id) => {

    const { data } = await api.get(
        `/payroll/${id}/slip`
    );

    return data;

};


export const approvePayroll = async (id) => {

    const { data } = await api.put(
        `/payroll/${id}/approve`
    );

    return data;

};


export const markSalaryPaid = async (

    id,

    payload

) => {

    const { data } = await api.put(

        `/payroll/${id}/pay`,

        payload

    );

    return data;

};


export const deletePayroll = async (id) => {

    const { data } = await api.delete(
        `/payroll/${id}`
    );

    return data;

};
export const downloadSalarySlipPdf = async (id) => {

    const response = await api.get(

        `/payroll/${id}/salary-slip/pdf`,

        {

            responseType: "blob",

        }

    );

    return response;

};

const payrollService = {

    generatePayroll,

    getPayrolls,

    getPayroll,

    getSalarySlip,

    approvePayroll,

    markSalaryPaid,

    deletePayroll,
    downloadSalarySlipPdf,

};

export default payrollService;