import api from "../lib/api";

export const applyJob = async (data) => {

    const res = await api.post(

        "/applications/apply",

        data

    );

    return res.data;

};

export const getApplications = async (

    page = 1

) => {

    const res = await api.get(

        `/applications?page=${page}`

    );

    return res.data;

};

export const getApplication = async (

    id

) => {

    const res = await api.get(

        `/applications/${id}`

    );

    return res.data;

};

export const deleteApplication = async (

    id

) => {

    const res = await api.delete(

        `/applications/${id}`

    );

    return res.data;

};


export const updateApplication = async (

    id,

    data

) => {

    const res = await api.put(

        `/applications/${id}`,

        data

    );

    return res.data;

};


export const changeApplicationStatus = async (

    id,

    data

) => {

    const res = await api.put(

        `/applications/${id}/status`,

        data

    );

    return res.data;

};


export const scheduleInterview = async (

    id,

    data

) => {

    const res = await api.put(

        `/applications/${id}/interview`,

        data

    );

    return res.data;

};


export const completeInterview = async (

    id,

    data

) => {

    const res = await api.put(

        `/applications/${id}/interview-complete`,

        data

    );

    return res.data;

};


export const offerCandidate = async (

    id,

    data

) => {

    const res = await api.put(

        `/applications/${id}/offer`,

        data

    );

    return res.data;

};


export const markJoined = async (

    id

) => {

    const res = await api.put(

        `/applications/${id}/join`

    );

    return res.data;

};


export const getResumeBank = async (

    filters = {}

) => {

    const params = new URLSearchParams();

    if (filters.location)

        params.append(

            "location",

            filters.location

        );

    if (filters.qualification)

        params.append(

            "qualification",

            filters.qualification

        );

    if (filters.experience)

        params.append(

            "experience",

            filters.experience

        );

    const res = await api.get(

        `/applications/resume-bank?${params.toString()}`

    );

    return res.data;

};

export const getRequirementApplications = async (id) => {

    const res = await api.get(
        `/applications/requirement/${id}`
    );

    return res.data;

};
export const createApplication=async(data)=>{

const res=await api.post(

"/applications",

data

);

return res.data;

}
export const checkApplication = async (jobId)=>{

    const res = await api.get(
        `/applications/check/${jobId}`
    );

    return res.data;

};