//! YAML parsing exposed to JavaScript.

use napi::Result;
use napi_derive::napi;

/// Parses YAML text and returns the result as a JavaScript-compatible value.
#[napi(js_name = "parseYaml")]
pub fn parse_yaml(yaml: String) -> Result<serde_json::Value> {
    serde_yml::from_str(&yaml).map_err(|error| napi::Error::from_reason(error.to_string()))
}

#[cfg(test)]
mod tests {
    use super::parse_yaml;

    #[test]
    fn parses_yaml_into_json_value() {
        let value = parse_yaml("name: liquid\nitems:\n  - one\n  - two\n".to_string()).unwrap();

        assert_eq!(value["name"], "liquid");
        assert_eq!(value["items"][0], "one");
        assert_eq!(value["items"][1], "two");
    }

    #[test]
    fn returns_error_for_invalid_yaml() {
        let result = parse_yaml("name: [".to_string());

        assert!(result.is_err());
    }
}
