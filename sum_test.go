package fixtures

import "testing"

func TestSum(t *testing.T) {
	if got := Sum(2, -3); got != -1 {
		t.Fatalf("Sum(2, -3) = %d; want -1", got)
	}
}
