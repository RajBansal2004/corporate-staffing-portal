import api from "../lib/api";

/*
=========================================
Create Requirement
POST /requirements
=========================================
*/

export const createRequirement = async (data) => {

    const res = await api.post(
        "/requirements",
        data
    );

    return res.data;

};

/*
=========================================
Get Requirements
GET /requirements
=========================================
*/

export const getRequirements = async (

    page = 1,

    limit = 10,

    filters = {}

) => {

    const params = new URLSearchParams();

    params.append("page", page);

    params.append("limit", limit);

    if (filters.search) {

        params.append(
            "search",
            filters.search
        );

    }

    if (filters.status) {

        params.append(
            "status",
            filters.status
        );

    }

    if (filters.priority) {

        params.append(
            "priority",
            filters.priority
        );

    }

    if (filters.service) {

        params.append(
            "service",
            filters.service
        );

    }

    if (filters.assignedRecruiter) {

        params.append(
            "assignedRecruiter",
            filters.assignedRecruiter
        );

    }

    const res = await api.get(

        `/requirements?${params.toString()}`

    );

    return res.data;

};

/*
=========================================
Get Single Requirement
GET /requirements/:id
=========================================
*/

export const getRequirement = async (id) => {

    const res = await api.get(

        `/requirements/${id}`

    );

    return res.data;

};

/*
=========================================
Update Requirement
PUT /requirements/:id
=========================================
*/

export const updateRequirement = async (

    id,

    data

) => {

    const res = await api.put(

        `/requirements/${id}`,

        data

    );

    return res.data;

};

/*
=========================================
Delete Requirement
DELETE /requirements/:id
=========================================
*/

export const deleteRequirement = async (

    id

) => {

    const res = await api.delete(

        `/requirements/${id}`

    );

    return res.data;

};

/*
=========================================
Assign Recruiter
PUT /requirements/:id/assign
=========================================
*/

export const assignRecruiter = async (

    id,

    userId

) => {

    const res = await api.put(

        `/requirements/${id}/assign`,

        {

            userId

        }

    );

    return res.data;

};