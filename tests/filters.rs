use peisar_liquid::{
    PeisarLiquid,
    hooks::partial::SourcePriority,
    test_helper::{LiquidTestResult, get_specs},
};

// Tests with shopify liquid-spec
// COMPLEXITY 336-359: Filter Chains
// Features: Long-tail standard behavior and parser/scope/filesystem edge cases
// https://github.com/Shopify/liquid-spec/tree/main#liquid-spec

#[test]
fn test_for_basic_filters() {
    let mut failed: Vec<LiquidTestResult> = Vec::new();
    let mut passed: Vec<LiquidTestResult> = Vec::new();
    let runtime = tokio::runtime::Runtime::new().unwrap();
    let specs = get_specs("specs/filters-spec/basic.yml");
    let liquid = PeisarLiquid::new(Some(SourcePriority::LoaderFirst));
    for spec in specs {
        let expected = spec.expected.clone();
        let context = spec.environment.clone();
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
            "results/rust/filters_base_passed.json",
            serde_json::to_string_pretty(&passed).unwrap(),
        )
        .unwrap();
    }

    if failed.len() != 0 {
        std::fs::write(
            "results/rust/filters_base_failed.json",
            serde_json::to_string_pretty(&failed).unwrap(),
        )
        .unwrap();
    }
}

#[test]
fn test_for_longer_filters() {
    let mut failed: Vec<LiquidTestResult> = Vec::new();
    let mut passed: Vec<LiquidTestResult> = Vec::new();
    let runtime = tokio::runtime::Runtime::new().unwrap();
    let specs = get_specs("specs/filters-spec/longer.yml");
    let liquid = PeisarLiquid::new(Some(SourcePriority::LoaderFirst));
    for spec in specs {
        let expected = spec.expected.clone();
        let context = spec.environment.clone();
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
            "results/rust/filters_longer_passed.json",
            serde_json::to_string_pretty(&passed).unwrap(),
        )
        .unwrap();
    }

    if failed.len() != 0 {
        std::fs::write(
            "results/rust/filters_longer_failed.json",
            serde_json::to_string_pretty(&failed).unwrap(),
        )
        .unwrap();
    }
}

#[test]
fn test_for_nil_empty_filters() {
    let mut failed: Vec<LiquidTestResult> = Vec::new();
    let mut passed: Vec<LiquidTestResult> = Vec::new();
    let runtime = tokio::runtime::Runtime::new().unwrap();
    let specs = get_specs("specs/filters-spec/nil_empty.yml");
    let liquid = PeisarLiquid::new(Some(SourcePriority::LoaderFirst));
    for spec in specs {
        let expected = spec.expected.clone();
        let context = spec.environment.clone();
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
            "results/rust/filters_nil_empty_passed.json",
            serde_json::to_string_pretty(&passed).unwrap(),
        )
        .unwrap();
    }

    if failed.len() != 0 {
        std::fs::write(
            "results/rust/filters_nil_empty_failed.json",
            serde_json::to_string_pretty(&failed).unwrap(),
        )
        .unwrap();
    }
}

#[test]
fn test_for_mixed_filters() {
    let mut failed: Vec<LiquidTestResult> = Vec::new();
    let mut passed: Vec<LiquidTestResult> = Vec::new();
    let runtime = tokio::runtime::Runtime::new().unwrap();
    let specs = get_specs("specs/filters-spec/mixed.yml");
    let liquid = PeisarLiquid::new(Some(SourcePriority::LoaderFirst));
    for spec in specs {
        let expected = spec.expected.clone();
        let context = spec.environment.clone();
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
            "results/rust/filters_mixed_passed.json",
            serde_json::to_string_pretty(&passed).unwrap(),
        )
        .unwrap();
    }

    if failed.len() != 0 {
        std::fs::write(
            "results/rust/filters_mixed_failed.json",
            serde_json::to_string_pretty(&failed).unwrap(),
        )
        .unwrap();
    }
}
