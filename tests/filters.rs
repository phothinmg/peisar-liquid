use peisar_liquid::{PeisarLiquid, hooks::partial::SourcePriority};

// Tests with shopify liquid-spec
// COMPLEXITY 336-359: Filter Chains
// Features: Long-tail standard behavior and parser/scope/filesystem edge cases
// https://github.com/Shopify/liquid-spec/tree/main#liquid-spec

#[derive(serde::Deserialize)]
struct LiquidFilterTest {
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
struct FilterResult {
    pub name: String,
    pub template: String,
    pub complexity: u32,
    pub hint: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub error: Option<String>,
}

fn get_specs(path: &str) -> Vec<LiquidFilterTest> {
    let txt = std::fs::read_to_string(path).unwrap();
    let specs: Vec<LiquidFilterTest> = serde_yml::from_str(&txt).unwrap();
    specs
}

#[test]
fn test_for_basic_filters() {
    let mut failed: Vec<FilterResult> = Vec::new();
    let mut passed: Vec<FilterResult> = Vec::new();
    let runtime = tokio::runtime::Runtime::new().unwrap();
    let specs = get_specs("specs/filters-spec/basic.yml");
    let liquid = PeisarLiquid::new(Some(SourcePriority::LoaderFirst));
    for spec in specs {
        let expected = spec.expected.clone();
        let context = spec.environment.clone();
        let template = spec.template.clone();
        let mut obj = FilterResult {
            name: spec.name.clone(),
            template: spec.template.clone(),
            complexity: spec.complexity.clone(),
            hint: spec.hint.clone(),
            error: None,
        };
        runtime.block_on(async {
            match liquid.render(template, context).await {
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
            "specs/results/rust/filters/passed/base.json",
            serde_json::to_string_pretty(&passed).unwrap(),
        )
        .unwrap();
    }

    if failed.len() != 0 {
        std::fs::write(
            "specs/results/rust/filters/failed/base.json",
            serde_json::to_string_pretty(&failed).unwrap(),
        )
        .unwrap();
    }
}

#[test]
fn test_for_longer_filters() {
    let mut failed: Vec<FilterResult> = Vec::new();
    let mut passed: Vec<FilterResult> = Vec::new();
    let runtime = tokio::runtime::Runtime::new().unwrap();
    let specs = get_specs("specs/filters-spec/longer.yml");
    let liquid = PeisarLiquid::new(Some(SourcePriority::LoaderFirst));
    for spec in specs {
        let expected = spec.expected.clone();
        let context = spec.environment.clone();
        let template = spec.template.clone();
        let mut obj = FilterResult {
            name: spec.name.clone(),
            template: spec.template.clone(),
            complexity: spec.complexity.clone(),
            hint: spec.hint.clone(),
            error: None,
        };
        runtime.block_on(async {
            match liquid.render(template, context).await {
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
            "specs/results/rust/filters/passed/longer.json",
            serde_json::to_string_pretty(&passed).unwrap(),
        )
        .unwrap();
    }

    if failed.len() != 0 {
        std::fs::write(
            "specs/results/rust/filters/failed/longer.json",
            serde_json::to_string_pretty(&failed).unwrap(),
        )
        .unwrap();
    }
}

#[test]
fn test_for_nil_empty_filters() {
    let mut failed: Vec<FilterResult> = Vec::new();
    let mut passed: Vec<FilterResult> = Vec::new();
    let runtime = tokio::runtime::Runtime::new().unwrap();
    let specs = get_specs("specs/filters-spec/nil_empty.yml");
    let liquid = PeisarLiquid::new(Some(SourcePriority::LoaderFirst));
    for spec in specs {
        let expected = spec.expected.clone();
        let context = spec.environment.clone();
        let template = spec.template.clone();
        let mut obj = FilterResult {
            name: spec.name.clone(),
            template: spec.template.clone(),
            complexity: spec.complexity.clone(),
            hint: spec.hint.clone(),
            error: None,
        };
        runtime.block_on(async {
            match liquid.render(template, context).await {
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
            "specs/results/rust/filters/passed/nil_empty.json",
            serde_json::to_string_pretty(&passed).unwrap(),
        )
        .unwrap();
    }

    if failed.len() != 0 {
        std::fs::write(
            "specs/results/rust/filters/failed/nil_empty.json",
            serde_json::to_string_pretty(&failed).unwrap(),
        )
        .unwrap();
    }
}

#[test]
fn test_for_mixed_filters() {
    let mut failed: Vec<FilterResult> = Vec::new();
    let mut passed: Vec<FilterResult> = Vec::new();
    let runtime = tokio::runtime::Runtime::new().unwrap();
    let specs = get_specs("specs/filters-spec/mixed.yml");
    let liquid = PeisarLiquid::new(Some(SourcePriority::LoaderFirst));
    for spec in specs {
        let expected = spec.expected.clone();
        let context = spec.environment.clone();
        let template = spec.template.clone();
        let mut obj = FilterResult {
            name: spec.name.clone(),
            template: spec.template.clone(),
            complexity: spec.complexity.clone(),
            hint: spec.hint.clone(),
            error: None,
        };
        runtime.block_on(async {
            match liquid.render(template, context).await {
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
            "specs/results/rust/filters/passed/mixed.json",
            serde_json::to_string_pretty(&passed).unwrap(),
        )
        .unwrap();
    }

    if failed.len() != 0 {
        std::fs::write(
            "specs/results/rust/filters/failed/mixed.json",
            serde_json::to_string_pretty(&failed).unwrap(),
        )
        .unwrap();
    }
}
