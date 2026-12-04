#[derive(serde::Deserialize)]
pub struct LiquidTest {
    #[allow(unused)]
    pub name: String,
    pub template: String,
    pub environment: serde_json::Value,
    pub expected: String,
    #[allow(unused)]
    pub complexity: u32,
    #[allow(unused)]
    pub hint: String,
}
#[derive(serde::Deserialize, serde::Serialize)]
pub struct LiquidTestResult {
    pub name: String,
    pub template: String,
    pub expected: String,
    pub complexity: u32,
    pub hint: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub error: Option<String>,
}

pub fn get_specs(path: &str) -> Vec<LiquidTest> {
    let txt = std::fs::read_to_string(path).unwrap();
    let specs: Vec<LiquidTest> = serde_yml::from_str(&txt).unwrap();
    specs
}
