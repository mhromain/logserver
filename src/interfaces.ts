export interface MobileLog {
  id: number;
  created: string;
  identifier: string;
  sdkVersion?: number;
  manufacturer?: string;
  model?: string;
  name?: string;
  os?: string;
  osVersion?: string;
  appVersion?: string;
  date?: string;
  function?: string;
  message?: string;
  appBuild?: string;
  level?: string;
  [key: string]: string | undefined | number;
}

export type BaseLog = {
  [key: string]: string | number | undefined;
};

export interface LogApiResponse {
  next?: string;
  previous?: string;
  count: number;
  total_pages: number;
  page_number: number;
  per_page: number;
  results: BaseLog[];
}

export interface Log {
  id: number;
  created: string;
  server?: string;
  service?: string;
  module?: string;
  pathname?: string;
  name?: string;
  message?: string;
  lineno?: number;
  logrule?: number;
  log_data?: any;
  service_config?: any;
  other_data?: any;
  exc_text?: string;
  exc_info?: string;
  level?: string;
  [key: string]: string | undefined | number;
}

export interface Filter {
  id: number;
  servernames: string[];
  ignore_for?: any;
  other_data?: any;
  status_display: string;
  title: string;
  comments?: any;
  taigaid?: any;
  created: string;
  renewal_ctr: number;
  auto_filter: boolean;
  status: string;
  pathname: string;
  lineno: number;
  valid_until: string;
  service: string;
  module?: any;
  name?: any;
  msg_rex?: any;
  send_to_client: boolean;
  first_log: number;
  last_log: number;
  [key: string]: any;
}

export interface FiltersApiResponse {
  next?: string;
  previous?: string;
  count: number;
  total_pages: number;
  page_number: number;
  per_page: number;
  results: Filter[];
}
