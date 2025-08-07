import type {
	AxiosError,
	AxiosInstance,
	AxiosPromise,
	AxiosResponse,
	InternalAxiosRequestConfig,
} from "axios";
import axios from "axios";
import Qs from "qs";

const onSuccessInterceptorRequest = async (
	config: InternalAxiosRequestConfig
) => {
	config.paramsSerializer = (params: any) =>
		Qs.stringify(params, {
			arrayFormat: "brackets",
		});
	return config;
};
const onErrorInterceptorRequest = (error: AxiosError) => Promise.reject(error);

const onErrorInterceptorResponse = (error: AxiosError) => {
	if (error.response && error.response.status) {
		if (
			error.response.status === 401
			&& !error.response.config?.url?.includes("logout")
		) {
			console.log("error.response :", error.response);
		} else {
			// const message =
			// 	typeof error.response?.data === "string"
			// 		? error.response?.data
			// 		: typeof error.response?.data?.msg === "string"
			// 			? error.response?.data.msg
			// 			: typeof error.response?.data?.errors === "string"
			// 				? error.response?.data?.errors
			// 				: typeof error.response?.data?.errors?.msg === "string"
			// 					? error.response?.data?.errors?.msg
			// 					: error.response?.data?.errors.length
			// 						? error.response?.data?.errors[0]?.msg
			// 						: "";
		}
	}
	return Promise.reject(error);
};
const onSuccessInterceptorResponse = (response: AxiosResponse) => {
	if (
		response.status === 200
		&& response.config.method !== "get"
		&& !response.config.url?.includes("auth")
	) {
	}
	return response;
};

axios.defaults.headers.post.Accept = "application/json";

const _axios: AxiosInstance = axios.create({
	baseURL: process.env.DATABASE_URL || "",
	timeout: 120 * 1000,
	// withCredentials: true, // Check cross-site Access-Control
});

_axios.interceptors.request.use(
	onSuccessInterceptorRequest,
	onErrorInterceptorRequest
);

_axios.interceptors.response.use(
	onSuccessInterceptorResponse,
	onErrorInterceptorResponse
);

/**
 *
 * @NOTE primary methods axios
 *
 */
class AxiosXHRConstructor {
	axiosInstance: AxiosInstance;
	constructor(axiosInstance: AxiosInstance) {
		this.axiosInstance = axiosInstance;
		this.$get = this.$get.bind(this);
		this.$post = this.$post.bind(this);
		this.$put = this.$put.bind(this);
		this.$delete = this.$delete.bind(this);
	}

	public $get(url: string, params?: any, config?: any): AxiosPromise {
		return this.axiosInstance.get(url, {
			...{ params },
			...config,
		});
	}

	public $post(url: string, data?: any, config?: any): AxiosPromise {
		return this.axiosInstance.post(url, data, config);
	}

	public $put(url: string, data?: any, config?: any): AxiosPromise {
		return this.axiosInstance.put(url, data, config);
	}

	public $delete(url: string, data?: any): AxiosPromise {
		// return this.axiosInstance.delete(url, {
		//   data,
		// });

		/**
		 * @hotfix {https://github.com/axios/axios/issues/3220}
		 */
		return this.axiosInstance.request({
			method: "delete",
			url,
			data,
		});
	}
}

export const BaseXHR = new AxiosXHRConstructor(_axios);

export default _axios;
