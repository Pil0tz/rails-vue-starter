class ApplicationController < ActionController::Base
  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern
  config.always_include_errors_hash = true

  def index
    @test_data = {
      foo: "2222",
      bar: "1111"
    }
    render inertia: "home/views/HomePage", props: {
      testdata: @test_data
    }
  end
end
