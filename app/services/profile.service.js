import api from "../lib/api";

export const changePasswordAPI = (data) => {

    return api.put(

        "/profile/change-password",

        data

    );

};