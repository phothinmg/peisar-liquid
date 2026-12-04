use peisar_liquid::{PeisarLiquid, hooks::partial::SourcePriority, test_helper::LiquidTestResult};
#[derive(serde::Deserialize)]
struct LiquidDateTest {
    #[allow(unused)]
    pub name: String,
    pub template: String,
    pub expected: String,
    #[allow(unused)]
    pub complexity: u32,
    #[allow(unused)]
    pub hint: String,
}
#[derive(serde::Deserialize)]
struct LiquidDateTest2 {
    #[allow(unused)]
    pub name: String,
    pub template: String,
    pub expected_pattern: String,
    #[allow(unused)]
    pub complexity: u32,
    #[allow(unused)]
    pub hint: String,
}

fn get_date_specs(path: &str) -> Vec<LiquidDateTest> {
    let txt = std::fs::read_to_string(path).unwrap();
    let specs: Vec<LiquidDateTest> = serde_yml::from_str(&txt).unwrap();
    specs
}
fn get_date_2_specs(path: &str) -> Vec<LiquidDateTest2> {
    let txt = std::fs::read_to_string(path).unwrap();
    let specs: Vec<LiquidDateTest2> = serde_yml::from_str(&txt).unwrap();
    specs
}

#[test]
fn test_for_date_filters() {
    let mut failed: Vec<LiquidTestResult> = Vec::new();
    let mut passed: Vec<LiquidTestResult> = Vec::new();
    let runtime = tokio::runtime::Runtime::new().unwrap();
    let specs = get_date_specs("specs/date_filter.yml");
    let liquid = PeisarLiquid::new(Some(SourcePriority::LoaderFirst));
    for spec in specs {
        let expected = spec.expected.clone();
        let template = spec.template.clone();
        let mut obj = LiquidTestResult {
            name: spec.name.clone(),
            template: spec.template.clone(),
            expected: spec.expected.clone(),
            complexity: spec.complexity.clone(),
            hint: spec.hint.clone(),
            error: None,
        };
        runtime.block_on(async {
            match liquid.render(template, serde_json::json!({})).await {
                Ok(actual) if actual == expected => {
                    passed.push(obj);
                    assert_eq!(expected, actual);
                }
                Ok(actual) => {
                    failed.push(obj);
                    assert_ne!(expected, actual);
                }
                Err(error) => {
                    eprintln!("Failed to render {}: {error}", spec.name);
                    obj.error = Some(error.to_string());
                    failed.push(obj);
                }
            }
        });
    }
    if passed.len() != 0 {
        std::fs::write(
            "results/rust/date_filters_passed.json",
            serde_json::to_string_pretty(&passed).unwrap(),
        )
        .unwrap();
    }

    if failed.len() != 0 {
        std::fs::write(
            "results/rust/date_filters_failed.json",
            serde_json::to_string_pretty(&failed).unwrap(),
        )
        .unwrap();
    }
}
#[test]
fn test_for_date_filters_2() {
    let mut failed: Vec<LiquidTestResult> = Vec::new();
    let mut passed: Vec<LiquidTestResult> = Vec::new();
    let runtime = tokio::runtime::Runtime::new().unwrap();
    let specs = get_date_2_specs("specs/date_filter_2.yml");
    let liquid = PeisarLiquid::new(Some(SourcePriority::LoaderFirst));
    for spec in specs {
        let expected = spec.expected_pattern.clone();
        let template = spec.template.clone();
        let mut obj = LiquidTestResult {
            name: spec.name.clone(),
            template: spec.template.clone(),
            expected: spec.expected_pattern.clone(),
            complexity: spec.complexity.clone(),
            hint: spec.hint.clone(),
            error: None,
        };
        runtime.block_on(async {
            match liquid.render(template, serde_json::json!({})).await {
                Ok(actual) if actual == expected => {
                    passed.push(obj);
                    assert_eq!(expected, actual);
                }
                Ok(actual) => {
                    failed.push(obj);
                    assert_ne!(expected, actual);
                }
                Err(error) => {
                    eprintln!("Failed to render {}: {error}", spec.name);
                    obj.error = Some(error.to_string());
                    failed.push(obj);
                }
            }
        });
    }
    if passed.len() != 0 {
        std::fs::write(
            "results/rust/date_filters_passed_2.json",
            serde_json::to_string_pretty(&passed).unwrap(),
        )
        .unwrap();
    }

    if failed.len() != 0 {
        std::fs::write(
            "results/rust/date_filters_failed_2.json",
            serde_json::to_string_pretty(&failed).unwrap(),
        )
        .unwrap();
    }
}
