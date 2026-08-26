// import axios from "axios";

// const api = axios.create({

//     baseURL: process.env.NEXT_PUBLIC_API_URL,

//     timeout: 30000,

//     headers: {

//         "Content-Type": "application/json"

//     }

// });

// export default api;


import axios from "axios";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,

    timeout: 30000,
});

// =====================================================
// REQUEST INTERCEPTOR
// =====================================================

api.interceptors.request.use(
    (config) => {

        // ---------------------------------------------
        // Token
        // ---------------------------------------------

        if (typeof window !== "undefined") {

            const token =
                localStorage.getItem("token");

            if (token) {

                config.headers.Authorization =
                    `Bearer ${token}`;

            }
        }

        // ---------------------------------------------
        // IMPORTANT
        // ---------------------------------------------
        // DO NOT set Content-Type here.
        //
        // Axios automatically handles:
        //
        // FormData:
        // multipart/form-data; boundary=...
        //
        // JSON:
        // application/json
        //
        // ---------------------------------------------

        return config;
    },

    (error) => {

        return Promise.reject(error);

    }
);


// =====================================================
// RESPONSE INTERCEPTOR
// =====================================================

api.interceptors.response.use(

    (response) => {

        return response;

    },

    (error) => {

        // Optional: useful for debugging API errors

        console.error(
            "API ERROR:",
            error.response?.data ||
            error.message
        );

        return Promise.reject(error);

    }

);


export default api;