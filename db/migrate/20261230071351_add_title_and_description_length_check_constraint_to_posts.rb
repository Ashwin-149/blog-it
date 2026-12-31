# frozen_string_literal: true

class AddTitleAndDescriptionLengthCheckConstraintToPosts < ActiveRecord::Migration[8.0]
  def change
    add_check_constraint :posts, "length(title) <= 125", name: "posts_title_length_check"
    add_check_constraint :posts, "length(description) <= 10000", name: "posts_description_length_check"
  end
end
