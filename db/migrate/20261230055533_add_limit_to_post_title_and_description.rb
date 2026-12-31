# frozen_string_literal: true

class AddLimitToPostTitleAndDescription < ActiveRecord::Migration[8.0]
  def up
    change_column :posts, :title, :string, limit: 125
    change_column :posts, :description, :text, limit: 10000
  end

  def down
    change_column :posts, :title, :string, limit: nil
    change_column :posts, :description, :text, limit: nil
  end
end
