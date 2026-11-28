pub fn decimal(n: u32) -> String {
    itoa::Buffer::new().format(n).to_owned()
}

#[test]
fn formats_number() {
    assert_eq!(decimal(42), "42");
}
